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
Z([3,'battle data-v-48fd3fc2'])
Z([3,'__e'])
Z([3,'battle-top data-v-48fd3fc2'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goPlayerInfo']],[[4],[[5],[[5],[1,'$0']],[1,1]]]],[[4],[[5],[1,'match']]]]]]]]]]])
Z([3,'player data-v-48fd3fc2'])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'team_name_a']],[1,'']],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'team_name_a']],[1,null]]])
Z([3,'playerName data-v-48fd3fc2'])
Z([[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'site_a']])
Z([[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'one_limit_a']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,4]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'match']],[3,'status']],[1,3]],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'sign_id_a']],[[6],[[7],[3,'match']],[3,'winner_id']]]])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'team_name_a']],[1,null]],[[2,'!='],[[6],[[7],[3,'match']],[3,'status']],[1,2]]])
Z(z[1])
Z(z[6])
Z(z[3])
Z(z[7])
Z(z[10])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'team_name_a']],[1,null]],[[2,'=='],[[6],[[7],[3,'match']],[3,'status']],[1,2]]])
Z(z[1])
Z(z[6])
Z(z[3])
Z(z[7])
Z(z[10])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'match']],[3,'status']],[1,3]],[[2,'=='],[[6],[[7],[3,'match']],[3,'waiver_user']],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'sign_id_a']]]])
Z([3,'score data-v-48fd3fc2'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'user_id_a']],[[6],[[7],[3,'$root']],[3,'g2']],[1,false]])
Z([3,'index'])
Z([3,'round_nums'])
Z([[6],[[7],[3,'match']],[3,'round_num']])
Z(z[26])
Z([[2,'!=='],[[6],[[6],[[6],[[7],[3,'match']],[3,'round_num']],[[7],[3,'index']]],[3,'top']],[1,'']])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'match']],[3,'round_num']],[[7],[3,'index']]],[3,'tiebreak']],[[2,'<'],[[6],[[6],[[6],[[7],[3,'match']],[3,'round_num']],[[7],[3,'index']]],[3,'top']],[[6],[[6],[[6],[[7],[3,'match']],[3,'round_num']],[[7],[3,'index']]],[3,'bot']]]])
Z([[2,'=='],[[6],[[7],[3,'match']],[3,'status']],[1,2]])
Z(z[1])
Z([3,'battle-bot data-v-48fd3fc2'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goPlayerInfo']],[[4],[[5],[[5],[1,'$0']],[1,2]]]],[[4],[[5],[1,'match']]]]]]]]]]])
Z(z[4])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'team_name_b']],[1,'']],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'team_name_b']],[1,null]]])
Z(z[1])
Z(z[6])
Z(z[35])
Z([[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'site_b']])
Z([[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'one_limit_b']])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g5']],[1,4]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'match']],[3,'status']],[1,3]],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'sign_id_b']],[[6],[[7],[3,'match']],[3,'winner_id']]]])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'team_name_b']],[1,null]],[[2,'!='],[[6],[[7],[3,'match']],[3,'status']],[1,2]]])
Z(z[1])
Z(z[6])
Z(z[35])
Z(z[41])
Z(z[44])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'team_name_b']],[1,null]],[[2,'=='],[[6],[[7],[3,'match']],[3,'status']],[1,2]]])
Z(z[1])
Z(z[6])
Z(z[35])
Z(z[41])
Z(z[44])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'match']],[3,'status']],[1,3]],[[2,'=='],[[6],[[7],[3,'match']],[3,'waiver_user']],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'sign_id_b']]]])
Z(z[24])
Z([[2,'?:'],[[6],[[6],[[7],[3,'match']],[3,'clash_info']],[3,'user_id_b']],[[6],[[7],[3,'$root']],[3,'g6']],[1,false]])
Z(z[26])
Z([3,'round_num'])
Z(z[28])
Z(z[26])
Z([[2,'!=='],[[6],[[6],[[6],[[7],[3,'match']],[3,'round_num']],[[7],[3,'index']]],[3,'bot']],[1,'']])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'match']],[3,'round_num']],[[7],[3,'index']]],[3,'tiebreak']],[[2,'<'],[[6],[[6],[[6],[[7],[3,'match']],[3,'round_num']],[[7],[3,'index']]],[3,'bot']],[[6],[[6],[[6],[[7],[3,'match']],[3,'round_num']],[[7],[3,'index']]],[3,'top']]]])
Z(z[32])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
function gz$gwx1_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_2)return __WXML_GLOBAL__.ops_cached.$gwx1_2
__WXML_GLOBAL__.ops_cached.$gwx1_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'matchBattle data-v-61f28f6f'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[7],[3,'match']],[3,'com_type']],[1,3]],[[2,'!='],[[6],[[7],[3,'match']],[3,'com_type']],[1,2]]],[[2,'!='],[[6],[[7],[3,'match']],[3,'com_type']],[1,5]]],[[2,'!='],[[6],[[7],[3,'match']],[3,'com_type']],[1,6]]])
Z([[2,'=='],[[6],[[7],[3,'match']],[3,'com_type']],[1,5]])
Z([3,'battleBox data-v-61f28f6f'])
Z([3,'__l'])
Z([3,'data-v-61f28f6f'])
Z([[7],[3,'match']])
Z([3,'dbd8fdb4-1'])
Z([3,'TimeBox data-v-61f28f6f'])
Z([[6],[[7],[3,'match']],[3,'game_time']])
Z([[2,'!='],[[6],[[7],[3,'match']],[3,'game_time']],[1,null]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_2);return __WXML_GLOBAL__.ops_cached.$gwx1_2
}
function gz$gwx1_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_3)return __WXML_GLOBAL__.ops_cached.$gwx1_3
__WXML_GLOBAL__.ops_cached.$gwx1_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'match'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[0])
Z([3,'matchBattle data-v-7709a86c'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,3]],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,2]]],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,5]]],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,6]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,5]])
Z([3,'battleBox data-v-7709a86c'])
Z([3,'__l'])
Z([3,'data-v-7709a86c'])
Z([[6],[[7],[3,'match']],[3,'$orig']])
Z([[2,'+'],[1,'1151e5aa-1-'],[[7],[3,'index']]])
Z([3,'TimeBox data-v-7709a86c'])
Z([[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'game_time']])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'game_time']],[1,null]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_3);return __WXML_GLOBAL__.ops_cached.$gwx1_3
}
function gz$gwx1_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_4)return __WXML_GLOBAL__.ops_cached.$gwx1_4
__WXML_GLOBAL__.ops_cached.$gwx1_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-df750f78'])
Z([[9],[[8],'auto',[1,false]],[[8],'use',[1,false]]])
Z([3,'100%'])
Z(z[2])
Z([3,'8f2416f0-1'])
Z([[4],[[5],[1,'default']]])
Z(z[1])
Z([3,'background-color:#f8f8f8;'])
Z(z[0])
Z(z[1])
Z([3,' '])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-2'],[1,',']],[1,'8f2416f0-1']])
Z([3,'matchBanner data-v-df750f78'])
Z([[9],[[9],[[9],[[8],'color',[1,'#000']],[[8],'fontWeight',[1,'700']]],[[8],'fontSize',[1,'36rpx']]],[[8],'zIndex',[1,2]]])
Z(z[0])
Z([3,'__e'])
Z(z[1])
Z([[7],[3,'tabId']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'tabSwitch']]]]]]]]])
Z([[9],[[9],[[9],[[8],'color',[1,'#bbbbbb']],[[8],'fontWeight',[1,'700']]],[[8],'fontSize',[1,'36rpx']]],[[8],'zIndex',[1,2]]])
Z([3,'18rpx'])
Z([[7],[3,'themeColor']])
Z([3,'14'])
Z([3,'52'])
Z([[7],[3,'list1']])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-3'],[1,',']],[1,'8f2416f0-1']])
Z([[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'user_type']],[1,1]],[[2,'=='],[[7],[3,'user_type']],[1,3]]],[[2,'<'],[[7],[3,'newTime']],[[7],[3,'overTime']]]])
Z([[2,'=='],[[7],[3,'tabId']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[29])
Z([3,'matchList data-v-df750f78'])
Z([[2,'+'],[[2,'+'],[1,'background-color:'],[[2,'?:'],[[2,'=='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]],[[2,'+'],[1,''],[[7],[3,'themeSubColor']]],[1,'rgba(181, 128, 66, 0.1200)']]],[1,';']])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'price']])
Z([3,'matchBottom data-v-df750f78'])
Z(z[1])
Z([3,'font-size:22rpx;color:#414141;'])
Z([[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'limit']],[1,0]])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'age']])
Z(z[1])
Z([[2,'?:'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'g0']],[[2,'-'],[1,1]]],[1,'width: 140rpx;display:flex;flex-direction: column;justify-content: center;margin: 10rpx 0;'],[1,'margin-top: 35rpx;width: 140rpx;']])
Z(z[0])
Z(z[16])
Z(z[1])
Z([[2,'+'],[1,''],[[7],[3,'themeColor']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goSignup']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'com_project']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[2,'||'],[[2,'||'],[[2,'<='],[[7],[3,'newTime']],[[7],[3,'oldTime']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'count']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'limit']]]],[[2,'>='],[[7],[3,'newTime']],[[7],[3,'overTime']]]])
Z([1,false])
Z([3,'circle'])
Z([3,'small'])
Z([[2,'||'],[[2,'||'],[[2,'?:'],[[2,'>='],[[7],[3,'newTime']],[[7],[3,'overTime']]],[1,'报名已结束'],[1,'报名']],[[2,'?:'],[[2,'<='],[[7],[3,'newTime']],[[7],[3,'oldTime']]],[1,'报名未开始'],[1,'报名']]],[[2,'?:'],[[2,'&&'],[[2,'>='],[[7],[3,'newTime']],[[7],[3,'oldTime']]],[[2,'<='],[[7],[3,'newTime']],[[7],[3,'overTime']]]],[1,'报名'],[1,'报名已结束']]])
Z([3,'primary'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'8f2416f0-4-'],[[7],[3,'index']]],[1,',']],[1,'8f2416f0-1']])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'g1']],[[2,'-'],[1,1]]])
Z(z[0])
Z(z[16])
Z(z[1])
Z(z[46])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'showTeamList']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'com_project']],[1,'']],[[7],[3,'index']]],[1,'id']]]]]]]]]]]]]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'status']],[1,4]])
Z(z[49])
Z(z[50])
Z(z[51])
Z([3,'团体名单'])
Z(z[53])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'8f2416f0-5-'],[[7],[3,'index']]],[1,',']],[1,'8f2416f0-1']])
Z([[2,'=='],[[7],[3,'tabId']],[1,1]])
Z(z[0])
Z(z[1])
Z([[7],[3,'matchContent']])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-6'],[1,',']],[1,'8f2416f0-1']])
Z(z[0])
Z(z[16])
Z(z[1])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'600rpx']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([3,'center'])
Z([1,14])
Z([[7],[3,'teamListShow']])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-7'],[1,',']],[1,'8f2416f0-1']])
Z(z[6])
Z([3,'team-phone data-v-df750f78'])
Z(z[0])
Z(z[1])
Z([3,'toast'])
Z([3,'left'])
Z([3,'150'])
Z([[7],[3,'teamInfo']])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-8'],[1,',']],[1,'8f2416f0-7']])
Z(z[6])
Z(z[0])
Z([1,true])
Z(z[1])
Z([3,'手机号'])
Z([3,'phone'])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-9'],[1,',']],[1,'8f2416f0-8']])
Z(z[6])
Z(z[0])
Z(z[16])
Z([3,'none'])
Z(z[1])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'phone']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'teamInfo']]]]]]]]]]])
Z(z[87])
Z([3,'11'])
Z([3,'请输入手机号'])
Z([[6],[[7],[3,'teamInfo']],[3,'phone']])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-10'],[1,',']],[1,'8f2416f0-9']])
Z(z[0])
Z(z[93])
Z(z[1])
Z([3,'验证码'])
Z([3,'6'])
Z([3,'code'])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-11'],[1,',']],[1,'8f2416f0-8']])
Z(z[6])
Z(z[0])
Z(z[16])
Z(z[101])
Z(z[1])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'code']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'teamInfo']]]]]]]]]]])
Z(z[87])
Z([3,'请输入验证码'])
Z([[6],[[7],[3,'teamInfo']],[3,'code']])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-12'],[1,',']],[1,'8f2416f0-11']])
Z(z[0])
Z(z[16])
Z(z[1])
Z(z[46])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'getCode']]]]]]]]])
Z([[2,'>'],[[7],[3,'teamTime']],[1,0]])
Z(z[49])
Z(z[50])
Z(z[51])
Z([[2,'?:'],[[2,'=='],[[7],[3,'teamTime']],[1,0]],[1,'获取验证码'],[[2,'+'],[[7],[3,'teamTime']],[1,'s后重试']]])
Z(z[53])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-13'],[1,',']],[1,'8f2416f0-7']])
Z(z[0])
Z(z[16])
Z(z[1])
Z(z[46])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'subTeamInfo']]]]]]]]])
Z([[7],[3,'teamSub']])
Z(z[49])
Z(z[50])
Z(z[51])
Z([3,'提交'])
Z(z[53])
Z([[2,'+'],[[2,'+'],[1,'8f2416f0-14'],[1,',']],[1,'8f2416f0-7']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_4);return __WXML_GLOBAL__.ops_cached.$gwx1_4
}
function gz$gwx1_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_5)return __WXML_GLOBAL__.ops_cached.$gwx1_5
__WXML_GLOBAL__.ops_cached.$gwx1_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z(z[1])
Z(z[1])
Z([3,'data-v-cec36cde vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([[9],[[8],'auto',[1,false]],[[8],'use',[1,false]]])
Z([3,'100%'])
Z([[7],[3,'upOption']])
Z([3,'1ca337d1-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'page data-v-cec36cde'])
Z([3,'top data-v-cec36cde'])
Z([3,'search data-v-cec36cde'])
Z(z[0])
Z(z[1])
Z(z[1])
Z([3,'data-v-cec36cde'])
Z([[9],[[9],[[9],[[9],[[8],'flex',[1,'2']],[[8],'fontSize',[1,'24rpx']]],[[8],'height',[1,'38rpx']]],[[8],'marginRight',[1,'10rpx']]],[[8],'backgroundColor',[1,'#fff']]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'confirm']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'value']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'输入运动员姓名或场地号'])
Z([[7],[3,'value']])
Z([[2,'+'],[[2,'+'],[1,'1ca337d1-2'],[1,',']],[1,'1ca337d1-1']])
Z(z[1])
Z(z[18])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'pshow']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'flex:1;'])
Z(z[0])
Z(z[1])
Z(z[18])
Z([[9],[[9],[[9],[[8],'flex',[1,'1']],[[8],'fontSize',[1,'24rpx']]],[[8],'height',[1,'38rpx']]],[[8],'width',[1,'172rpx']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'pickervalue']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([1,true])
Z([3,'#fff'])
Z([[7],[3,'pickervalue']])
Z([[2,'+'],[[2,'+'],[1,'1ca337d1-3'],[1,',']],[1,'1ca337d1-1']])
Z([[2,'!'],[[7],[3,'pageshow']]])
Z([3,'index'])
Z([3,'match'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([3,'id'])
Z([3,'matchBattle data-v-cec36cde'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,3]],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,2]]],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,5]]],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,6]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,5]])
Z([3,'battleBox data-v-cec36cde'])
Z(z[0])
Z(z[18])
Z([[6],[[7],[3,'match']],[3,'$orig']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'1ca337d1-4-'],[[7],[3,'index']]],[1,',']],[1,'1ca337d1-1']])
Z([[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'status']],[1,0]])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[18])
Z(z[33])
Z([[7],[3,'columns']])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'pickerconfirm']]]]]]]]])
Z(z[33])
Z([[7],[3,'pickshow']])
Z([3,'10'])
Z([[2,'+'],[[2,'+'],[1,'1ca337d1-5'],[1,',']],[1,'1ca337d1-1']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_5);return __WXML_GLOBAL__.ops_cached.$gwx1_5
}
function gz$gwx1_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_6)return __WXML_GLOBAL__.ops_cached.$gwx1_6
__WXML_GLOBAL__.ops_cached.$gwx1_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z(z[1])
Z(z[1])
Z([3,'data-v-1242e8a1 vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([[9],[[8],'auto',[1,false]],[[8],'use',[1,false]]])
Z([3,'100%'])
Z([[7],[3,'upOption']])
Z([3,'08747ee8-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'page data-v-1242e8a1'])
Z([3,'top data-v-1242e8a1'])
Z([[2,'!'],[[7],[3,'not_shadow']]])
Z([3,'search data-v-1242e8a1'])
Z(z[0])
Z(z[1])
Z(z[1])
Z([3,'data-v-1242e8a1'])
Z([[9],[[9],[[9],[[9],[[8],'flex',[1,'2']],[[8],'fontSize',[1,'24rpx']]],[[8],'height',[1,'38rpx']]],[[8],'marginRight',[1,'10rpx']]],[[8],'backgroundColor',[1,'#fff']]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'confirm']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'value']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'输入运动员姓名或场地号'])
Z([[7],[3,'value']])
Z([[2,'+'],[[2,'+'],[1,'08747ee8-2'],[1,',']],[1,'08747ee8-1']])
Z(z[1])
Z(z[19])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'pshow']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'flex:1;'])
Z(z[0])
Z(z[1])
Z(z[19])
Z([[9],[[9],[[9],[[8],'flex',[1,'1']],[[8],'fontSize',[1,'24rpx']]],[[8],'height',[1,'38rpx']]],[[8],'width',[1,'172rpx']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'pickervalue']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([1,true])
Z([3,'#fff'])
Z([[7],[3,'pickervalue']])
Z([[2,'+'],[[2,'+'],[1,'08747ee8-3'],[1,',']],[1,'08747ee8-1']])
Z([[2,'!'],[[7],[3,'pageshow']]])
Z([3,'index'])
Z([3,'match'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([3,'id'])
Z([3,'matchBattle data-v-1242e8a1'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,3]],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,2]]],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,5]]],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,6]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'com_type']],[1,5]])
Z([3,'battleBox data-v-1242e8a1'])
Z(z[0])
Z(z[19])
Z([[6],[[7],[3,'match']],[3,'$orig']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'08747ee8-4-'],[[7],[3,'index']]],[1,',']],[1,'08747ee8-1']])
Z([3,'battleInfo data-v-1242e8a1'])
Z([3,'TimeBox data-v-1242e8a1'])
Z([[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'game_time']])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'game_time']],[1,null]])
Z([[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'status']],[1,3]])
Z(z[0])
Z(z[1])
Z(z[1])
Z(z[1])
Z(z[19])
Z(z[34])
Z([[7],[3,'columns']])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'pickerconfirm']]]]]]]]])
Z(z[34])
Z([[7],[3,'pickshow']])
Z([3,'10'])
Z([[2,'+'],[[2,'+'],[1,'08747ee8-5'],[1,',']],[1,'08747ee8-1']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_6);return __WXML_GLOBAL__.ops_cached.$gwx1_6
}
function gz$gwx1_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_7)return __WXML_GLOBAL__.ops_cached.$gwx1_7
__WXML_GLOBAL__.ops_cached.$gwx1_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'i'])
Z([3,'el'])
Z([[6],[[7],[3,'$root']],[3,'l8']])
Z([3,'name'])
Z([3,'container data-v-bc872704'])
Z([3,'el_index'])
Z([3,'item'])
Z([[6],[[7],[3,'el']],[3,'l0']])
Z([3,'id'])
Z([[6],[[7],[3,'item']],[3,'m0']])
Z([3,'index'])
Z(z[6])
Z([[6],[[7],[3,'el']],[3,'l7']])
Z(z[8])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[[5],[1,'tbody']],[1,'_ul']],[1,'data-v-bc872704']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'g0']],[1,'minheight'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'item']],[3,'g1']],[1,'height'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'item']],[3,'g2']],[1,'heights'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'item']],[3,'g3']],[1,'fiveHeight'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'item']],[3,'g4']],[1,'sixHeight'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'item']],[3,'g5']],[1,'teamHeight'],[1,'']]],[[2,'?:'],[[6],[[7],[3,'item']],[3,'g6']],[1,'teamHeights'],[1,'']]]])
Z([[2,'+'],[[2,'+'],[1,'background-color:'],[[2,'?:'],[[2,'!='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]],[[2,'+'],[1,''],[[7],[3,'themeSubColor']]],[1,'']]],[1,';']])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'one_limit']])
Z([3,'__e'])
Z([[4],[[5],[[5],[[5],[[5],[1,'clone']],[1,'_li']],[1,'data-v-bc872704']],[[2,'?:'],[[6],[[7],[3,'item']],[3,'g7']],[1,'tuanfrom'],[1,'feituan']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goPlayerInfo']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[5],[[4],[[5],[[5],[[5],[1,'form']],[1,'name']],[[6],[[6],[[7],[3,'el']],[3,'$orig']],[3,'name']]]]],[[4],[[5],[[5],[[5],[1,'list']],[1,'id']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'id']]]]]]]]]]]]]]]])
Z(z[15])
Z([[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'seed_num']],[1,null]])
Z(z[16])
Z([3,'siteIndex'])
Z([3,'site'])
Z([[6],[[7],[3,'item']],[3,'l6']])
Z(z[8])
Z([3,'score _li data-v-bc872704'])
Z([[2,'?:'],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'team_name']],[1,'display:block'],[1,'']])
Z([[2,'=='],[[7],[3,'siteIndex']],[[7],[3,'index']]])
Z([[2,'!=='],[[7],[3,'siteIndex']],[[7],[3,'index']]])
Z([3,'scoreIndex'])
Z([3,'score'])
Z([[6],[[7],[3,'site']],[3,'l5']])
Z(z[31])
Z([3,'data-v-bc872704'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'sign_id']],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'sign_id_a']]],[[2,'=='],[[6],[[6],[[7],[3,'site']],[3,'$orig']],[3,'sign_id']],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'sign_id_b']]]])
Z([[4],[[5],[[5],[1,'data-v-bc872704']],[[2,'?:'],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'team_score_a']],[1,'p_arr_two'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'score']],[3,'g8']],[1,1]],[1,'p_arr_one'],[1,'p_arr_three']]]]])
Z([3,'currentScoreIndex'])
Z([3,'currentScore'])
Z([[6],[[7],[3,'score']],[3,'l1']])
Z(z[38])
Z([[2,'!=='],[[6],[[6],[[7],[3,'currentScore']],[3,'$orig']],[3,'tiebreak']],[1,'']])
Z([3,'team_currentScoreIndex'])
Z([3,'team_currentScore'])
Z([[6],[[7],[3,'score']],[3,'l2']])
Z(z[43])
Z([3,'hang data-v-bc872704'])
Z([[2,'?:'],[[6],[[7],[3,'team_currentScore']],[3,'g10']],[1,'justify-content:unset'],[1,'']])
Z([3,'team_item_currentScoreIndex'])
Z([3,'team_item_currentScore'])
Z([[6],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'team_score_a']],[[7],[3,'team_currentScoreIndex']]])
Z(z[49])
Z([[2,'!=='],[[6],[[7],[3,'team_item_currentScore']],[3,'tiebreak']],[1,'']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'team_waiver']],[[6],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'team_waiver']],[[7],[3,'team_currentScoreIndex']]]],[[6],[[6],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'team_waiver']],[[7],[3,'team_currentScoreIndex']]],[3,'waiver_user']]],[[2,'=='],[[6],[[6],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'team_waiver']],[[7],[3,'team_currentScoreIndex']]],[3,'waiver_user']],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'sign_id']]]])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'sign_id']],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'sign_id_b']]],[[2,'=='],[[6],[[6],[[7],[3,'site']],[3,'$orig']],[3,'sign_id']],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'sign_id_a']]]])
Z([[4],[[5],[[5],[1,'data-v-bc872704']],[[2,'?:'],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'team_score_b']],[1,'p_arr_two'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'score']],[3,'g11']],[1,1]],[1,'p_arr_one'],[1,'p_arr_three']]]]])
Z([[2,'?:'],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'team_score_b']],[1,'width:100%;height:100%;'],[1,'']])
Z(z[38])
Z(z[39])
Z([[6],[[7],[3,'score']],[3,'l3']])
Z(z[38])
Z(z[42])
Z(z[43])
Z(z[44])
Z([[6],[[7],[3,'score']],[3,'l4']])
Z(z[43])
Z(z[47])
Z([[2,'?:'],[[6],[[7],[3,'team_currentScore']],[3,'g13']],[1,'justify-content:unset'],[1,'']])
Z(z[49])
Z(z[50])
Z([[6],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'team_score_b']],[[7],[3,'team_currentScoreIndex']]])
Z(z[49])
Z(z[53])
Z(z[54])
Z([[2,'!'],[[2,'||'],[[2,'=='],[[7],[3,'system_type']],[1,3]],[[2,'=='],[[7],[3,'system_type']],[1,4]]]])
Z([[6],[[7],[3,'el']],[3,'m1']])
Z([[6],[[7],[3,'el']],[3,'m2']])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'rank_one']],[1,null]],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'rank_one']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'rank_one']],[1,null]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_7);return __WXML_GLOBAL__.ops_cached.$gwx1_7
}
function gz$gwx1_8(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_8)return __WXML_GLOBAL__.ops_cached.$gwx1_8
__WXML_GLOBAL__.ops_cached.$gwx1_8=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-702b72ea'])
Z([[2,'=='],[[7],[3,'types']],[1,6]])
Z([3,'index'])
Z([3,'match'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[2])
Z([3,'battle-top data-v-702b72ea'])
Z([3,'__e'])
Z([3,'player data-v-702b72ea'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goPlayerInfo']],[[4],[[5],[[5],[1,'$0']],[1,3]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'match']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'site']],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'user_name']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'team_name']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'team_name']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'seed_num']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'one_limit']],[1,null]])
Z([[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'two_limit']])
Z([[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'three_limit']])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'win_site']],[1,null]],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'win_site']],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'sign_id']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'sign_id']],[1,0]],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'waiver_user']]],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'waiver_user']],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'sign_id']]]])
Z([3,'score data-v-702b72ea'])
Z(z[2])
Z([3,'round_nums'])
Z([[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']])
Z(z[2])
Z([[2,'!=='],[[6],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'top']],[1,'']])
Z([[6],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'tiebreak']])
Z([[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'status']],[1,2]])
Z([[2,'=='],[[7],[3,'types']],[1,3]])
Z(z[2])
Z(z[3])
Z([[6],[[7],[3,'$root']],[3,'l1']])
Z(z[2])
Z([3,'battle battles data-v-702b72ea'])
Z([3,'background-color:#fff;'])
Z([[6],[[7],[3,'match']],[3,'g10']])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goPlayerInfo']],[[4],[[5],[[5],[1,'$0']],[1,1]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'match']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'site_a']],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'name_a']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'team_name_a']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'team_name_a']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'seed_num_a']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'one_limit_a']],[1,null]])
Z([[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'two_limit_a']])
Z([[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'three_limit_a']])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'win_site']],[1,null]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'win_site']],[3,'user_sign_id']],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'sign_id_a']]]])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'sign_id_a']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'waiver_user']],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'sign_id_a']]]])
Z(z[19])
Z(z[2])
Z(z[21])
Z(z[22])
Z(z[2])
Z(z[24])
Z([[2,'&&'],[[6],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'tiebreak']],[[2,'<'],[[6],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'top']],[[6],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'bot']]]])
Z(z[26])
Z([3,'battle-bot data-v-702b72ea'])
Z(z[7])
Z(z[8])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goPlayerInfo']],[[4],[[5],[[5],[1,'$0']],[1,2]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'match']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'site_b']],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'name_b']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'team_name_b']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'team_name_b']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'seed_num_b']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'one_limit_b']],[1,null]])
Z([[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'two_limit_b']])
Z([[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'three_limit_b']])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'win_site']],[1,null]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'win_site']],[3,'user_sign_id']],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'sign_id_b']]]])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'sign_id_b']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'waiver_user']],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'sign_id_b']]]])
Z(z[19])
Z(z[2])
Z([3,'score'])
Z(z[22])
Z(z[2])
Z([[2,'!=='],[[6],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'bot']],[1,'']])
Z([[2,'&&'],[[6],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'tiebreak']],[[2,'<'],[[6],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'bot']],[[6],[[6],[[6],[[6],[[7],[3,'match']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'top']]]])
Z(z[26])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'types']],[1,2]],[[2,'=='],[[7],[3,'types']],[1,1]]],[[2,'=='],[[7],[3,'types']],[1,4]]])
Z(z[2])
Z(z[3])
Z([[6],[[7],[3,'$root']],[3,'l2']])
Z(z[2])
Z(z[32])
Z([[6],[[7],[3,'match']],[3,'g31']])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[38])
Z(z[39])
Z(z[40])
Z(z[41])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
Z(z[46])
Z(z[47])
Z(z[19])
Z(z[2])
Z(z[21])
Z(z[22])
Z(z[2])
Z(z[24])
Z(z[54])
Z(z[26])
Z(z[56])
Z(z[7])
Z(z[8])
Z(z[59])
Z(z[60])
Z(z[61])
Z(z[62])
Z(z[63])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[68])
Z(z[19])
Z(z[2])
Z(z[71])
Z(z[22])
Z(z[2])
Z(z[74])
Z(z[75])
Z(z[26])
Z([[2,'=='],[[7],[3,'types']],[1,5]])
Z([3,'indexa'])
Z([3,'items'])
Z([[6],[[7],[3,'$root']],[3,'l5']])
Z(z[127])
Z([3,'indexs'])
Z([3,'item'])
Z([[6],[[7],[3,'items']],[3,'l4']])
Z(z[131])
Z(z[2])
Z([3,'matchs'])
Z([[6],[[7],[3,'item']],[3,'l3']])
Z(z[2])
Z(z[32])
Z(z[6])
Z(z[7])
Z(z[8])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goPlayerInfo']],[[4],[[5],[[5],[1,'$0']],[1,1]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[4],[[5],[[5],[[5],[1,'match']],[1,'']],[[7],[3,'indexa']]]]],[[4],[[5],[[5],[[5],[1,'']],[1,'']],[[7],[3,'indexs']]]]],[[4],[[5],[[5],[[5],[1,'']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'site_a']],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'name_a']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'team_name_a']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'team_name_a']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'seed_num_a']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'one_limit_a']],[1,null]])
Z([[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'two_limit_a']])
Z([[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'three_limit_a']])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'win_site']],[1,null]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'win_site']],[3,'user_sign_id']],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'sign_id_a']]]])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'sign_id_a']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'waiver_user']],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'sign_id_a']]]])
Z(z[19])
Z([3,'scoreIndex'])
Z(z[21])
Z([[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'score']])
Z(z[154])
Z(z[156])
Z([[2,'!=='],[[6],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'score']],[[7],[3,'scoreIndex']]],[3,'top']],[1,'']])
Z([[2,'&&'],[[6],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'score']],[[7],[3,'scoreIndex']]],[3,'tiebreak']],[[2,'<'],[[6],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'score']],[[7],[3,'scoreIndex']]],[3,'top']],[[6],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'score']],[[7],[3,'scoreIndex']]],[3,'bot']]]])
Z([[2,'=='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'status']],[1,2]])
Z(z[56])
Z(z[7])
Z(z[8])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goPlayerInfo']],[[4],[[5],[[5],[1,'$0']],[1,2]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[4],[[5],[[5],[[5],[1,'match']],[1,'']],[[7],[3,'indexa']]]]],[[4],[[5],[[5],[[5],[1,'']],[1,'']],[[7],[3,'indexs']]]]],[[4],[[5],[[5],[[5],[1,'']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'site_b']],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'name_b']]])
Z([[2,'=='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'team_name_b']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'team_name_b']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'seed_num_b']],[1,null]])
Z([[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'one_limit_b']],[1,null]])
Z([[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'two_limit_b']])
Z([[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'three_limit_b']])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'win_site']],[1,null]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'win_site']],[3,'user_sign_id']],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'sign_id_b']]]])
Z([[2,'&&'],[[2,'!='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'sign_id_b']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'waiver_user']],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'sign_id_b']]]])
Z(z[19])
Z(z[2])
Z(z[71])
Z(z[156])
Z(z[2])
Z([[2,'!=='],[[6],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'bot']],[1,'']])
Z([[2,'&&'],[[6],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'tiebreak']],[[2,'<'],[[6],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'bot']],[[6],[[6],[[6],[[6],[[7],[3,'matchs']],[3,'$orig']],[3,'score']],[[7],[3,'index']]],[3,'top']]]])
Z(z[161])
})(__WXML_GLOBAL__.ops_cached.$gwx1_8);return __WXML_GLOBAL__.ops_cached.$gwx1_8
}
function gz$gwx1_9(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_9)return __WXML_GLOBAL__.ops_cached.$gwx1_9
__WXML_GLOBAL__.ops_cached.$gwx1_9=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!='],[[7],[3,'types']],[1,5]])
Z([[4],[[5],[[5],[[5],[1,'roundSwiper']],[1,'data-v-7ac23ffc']],[[2,'?:'],[[2,'=='],[[7],[3,'types']],[1,5]],[1,'roundNameP'],[1,'']]]])
Z(z[0])
Z([3,'__l'])
Z([3,'data-v-7ac23ffc'])
Z([[2,'?:'],[[7],[3,'toLeft']],[1,'slide-Left'],[1,'slide-Right']])
Z([3,'89cadc14-1'])
Z([[4],[[5],[1,'default']]])
Z(z[0])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx1_9);return __WXML_GLOBAL__.ops_cached.$gwx1_9
}
function gz$gwx1_10(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_10)return __WXML_GLOBAL__.ops_cached.$gwx1_10
__WXML_GLOBAL__.ops_cached.$gwx1_10=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'__e'])
Z(z[1])
Z(z[1])
Z([3,'data-v-60665764 vue-ref'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^init']],[[4],[[5],[[4],[[5],[1,'mescrollInit']]]]]]]],[[4],[[5],[[5],[1,'^down']],[[4],[[5],[[4],[[5],[1,'downCallback']]]]]]]],[[4],[[5],[[5],[1,'^up']],[[4],[[5],[[4],[[5],[1,'upCallback']]]]]]]]])
Z([3,'mescrollRef'])
Z([[9],[[8],'auto',[1,false]],[[8],'use',[1,false]]])
Z([3,'100%'])
Z(z[7])
Z([3,'94b5b62c-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'endCheck data-v-60665764'])
Z(z[0])
Z(z[1])
Z([3,'data-v-60665764'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'slideNumChange']]]]]]]]])
Z([[7],[3,'slide']])
Z([[2,'+'],[[2,'+'],[1,'94b5b62c-2'],[1,',']],[1,'94b5b62c-1']])
Z(z[15])
Z([[2,'!='],[[7],[3,'type']],[1,5]])
Z([3,'_table data-v-60665764'])
Z([3,'_tr data-v-60665764'])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z([[6],[[7],[3,'$root']],[3,'g1']])
Z([[6],[[7],[3,'$root']],[3,'g2']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[26])
Z([3,'tr _tr data-v-60665764'])
Z([[2,'+'],[[2,'+'],[1,'background-color:'],[[2,'?:'],[[2,'!='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]],[[2,'+'],[1,''],[[7],[3,'themeSubColor']]],[1,'']]],[1,';']])
Z([[2,'!='],[[6],[[6],[[7],[3,'rangForm']],[1,0]],[3,'series_all']],[1,0]])
Z(z[32])
Z(z[32])
})(__WXML_GLOBAL__.ops_cached.$gwx1_10);return __WXML_GLOBAL__.ops_cached.$gwx1_10
}
function gz$gwx1_11(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_11)return __WXML_GLOBAL__.ops_cached.$gwx1_11
__WXML_GLOBAL__.ops_cached.$gwx1_11=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-3c5221b4 vue-ref'])
Z([3,'mescrollRef'])
Z([[9],[[8],'auto',[1,false]],[[8],'use',[1,false]]])
Z([3,'100%'])
Z(z[3])
Z([3,'400ec45f-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'data-v-3c5221b4'])
Z([3,'width:100%;background-color:#fbfbfb;'])
Z(z[0])
Z([3,'__e'])
Z(z[8])
Z([[4],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'slideNumChange']]]]]]]]])
Z([[7],[3,'slide']])
Z([[2,'+'],[[2,'+'],[1,'400ec45f-2'],[1,',']],[1,'400ec45f-1']])
Z(z[0])
Z(z[11])
Z(z[8])
Z([[2,'!'],[[7],[3,'shows']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^roundNum']],[[4],[[5],[[4],[[5],[1,'roundChange']]]]]]]]])
Z([[7],[3,'roundList']])
Z([[7],[3,'roundSwiperIndex']])
Z([[7],[3,'type']])
Z([[2,'+'],[[2,'+'],[1,'400ec45f-3'],[1,',']],[1,'400ec45f-1']])
Z([[7],[3,'shows']])
Z(z[8])
Z([3,'padding:20rpx;text-align:center;'])
Z([[7],[3,'get_check']])
Z(z[0])
Z(z[8])
Z([[2,'!'],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,1]],[[2,'=='],[[7],[3,'stage']],[1,2]]],[[2,'=='],[[7],[3,'type']],[1,3]]],[[2,'=='],[[7],[3,'type']],[1,5]]],[[2,'=='],[[7],[3,'type']],[1,6]]]])
Z([[7],[3,'isno']])
Z([[7],[3,'keys']])
Z([[7],[3,'signForm']])
Z(z[21])
Z([[7],[3,'roundNum']])
Z([[7],[3,'roundObj']])
Z([[7],[3,'source']])
Z([[7],[3,'system_type']])
Z(z[23])
Z([[2,'+'],[[2,'+'],[1,'400ec45f-4'],[1,',']],[1,'400ec45f-1']])
Z(z[0])
Z(z[11])
Z([3,'round-form data-v-3c5221b4 vue-ref'])
Z([[2,'!'],[[2,'||'],[[2,'||'],[[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,1]],[[2,'=='],[[7],[3,'stage']],[1,1]]],[[2,'=='],[[7],[3,'type']],[1,2]]],[[2,'=='],[[7],[3,'type']],[1,4]]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^loadmore']],[[4],[[5],[[4],[[5],[[5],[1,'roundForms']],[[4],[[5],[[5],[1,1]],[1,'A']]]]]]]]]]])
Z([3,'form'])
Z([[7],[3,'form']])
Z(z[21])
Z(z[38])
Z([3,'overflow-x:hidden;'])
Z(z[39])
Z([[2,'+'],[[2,'+'],[1,'400ec45f-5'],[1,',']],[1,'400ec45f-1']])
Z([[7],[3,'isMore']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_11);return __WXML_GLOBAL__.ops_cached.$gwx1_11
}
function gz$gwx1_12(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_12)return __WXML_GLOBAL__.ops_cached.$gwx1_12
__WXML_GLOBAL__.ops_cached.$gwx1_12=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-7ad6d341 vue-ref'])
Z([[7],[3,'formRef']])
Z([3,'toast'])
Z([[7],[3,'form']])
Z([3,'5e772dfa-1'])
Z([[4],[[5],[1,'default']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'formLabel']])
Z(z[7])
Z(z[0])
Z([3,'data-v-7ad6d341'])
Z([[6],[[7],[3,'item']],[3,'label']])
Z([[8],'marginLeft',[1,'20rpx']])
Z([3,'250rpx'])
Z([[6],[[7],[3,'item']],[3,'prop']])
Z([1,true])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]],[1,',']],[1,'5e772dfa-1']])
Z(z[6])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'input']],[[2,'!='],[[6],[[7],[3,'item']],[3,'label']],[1,'姓名']]],[[2,'!='],[[6],[[7],[3,'item']],[3,'label']],[1,'证件号']]])
Z(z[0])
Z([3,'__e'])
Z([3,'none'])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'$1']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[[5],[1,'form']],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'formLabel']],[1,'']],[[7],[3,'index']]],[1,'prop']]]]]]]]]]]]]]])
Z([3,'right'])
Z([[2,'+'],[1,'请输入'],[[6],[[7],[3,'item']],[3,'label']]])
Z([[6],[[7],[3,'form']],[[6],[[7],[3,'item']],[3,'prop']]])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-3-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'label']],[1,'姓名']],[[2,'=='],[[7],[3,'Findex']],[1,0]]])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'user_name']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z(z[26])
Z(z[27])
Z([[7],[3,'user_name']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-4-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'input']],[[2,'=='],[[6],[[7],[3,'item']],[3,'label']],[1,'姓名']]],[[2,'!='],[[7],[3,'Findex']],[1,0]]])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[12])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-5-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'label']],[1,'证件号']],[[2,'=='],[[7],[3,'Findex']],[1,0]]])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'user_id_card']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z(z[26])
Z(z[27])
Z([[7],[3,'user_id_card']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-6-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'input']],[[2,'=='],[[6],[[7],[3,'item']],[3,'label']],[1,'证件号']]],[[2,'!='],[[7],[3,'Findex']],[1,0]]])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[12])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-7-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,'number']],[[2,'=='],[[6],[[7],[3,'item']],[3,'label']],[1,'年龄']]])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[12])
Z(z[25])
Z(z[26])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'label']],[1,'年龄']],[1,2],[1,11]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'label']],[1,'手机号码']],[1,11],[1,0]])
Z(z[27])
Z([3,'number'])
Z(z[28])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-8-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'number']],[[2,'=='],[[6],[[7],[3,'item']],[3,'label']],[1,'手机号码']]],[[2,'!='],[[7],[3,'Findex']],[1,0]]])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[12])
Z(z[25])
Z(z[26])
Z(z[77])
Z(z[78])
Z(z[27])
Z(z[80])
Z(z[28])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-9-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'number']],[[2,'=='],[[6],[[7],[3,'item']],[3,'label']],[1,'手机号码']]],[[2,'=='],[[7],[3,'Findex']],[1,0]]])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[12])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'user_phone']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z(z[26])
Z(z[77])
Z(z[78])
Z(z[27])
Z(z[80])
Z([[7],[3,'user_phone']])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-10-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'sex']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'radio']],[[2,'=='],[[7],[3,'Findex']],[1,0]]])
Z([[7],[3,'themeColor']])
Z(z[0])
Z(z[22])
Z(z[12])
Z(z[25])
Z(z[28])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-11-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
Z(z[6])
Z(z[0])
Z(z[12])
Z([3,'教练'])
Z([3,'24'])
Z([3,'1'])
Z([3,'36'])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-12-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-11-'],[[7],[3,'index']]]])
Z(z[0])
Z(z[12])
Z([3,'队员'])
Z(z[122])
Z([3,'0'])
Z(z[124])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-13-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-11-'],[[7],[3,'index']]]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,'image']])
Z(z[0])
Z(z[22])
Z(z[22])
Z(z[12])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^afterRead']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'afterRead']],[[4],[[5],[[5],[[5],[1,'$event']],[1,'$0']],[[7],[3,'index']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'formLabel']],[1,'']],[[7],[3,'index']]],[1,'prop']]]]]]]]]]]]]],[[4],[[5],[[5],[1,'^delete']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'deletePic']],[[4],[[5],[[5],[[5],[1,'$event']],[1,'$0']],[[7],[3,'index']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'formLabel']],[1,'']],[[7],[3,'index']]],[1,'prop']]]]]]]]]]]]]]])
Z([[6],[[7],[3,'form']],[[2,'+'],[1,'views'],[[7],[3,'index']]]])
Z([1,1])
Z(z[17])
Z(z[123])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'5e772dfa-14-'],[[7],[3,'index']]],[1,',']],[[2,'+'],[1,'5e772dfa-2-'],[[7],[3,'index']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_12);return __WXML_GLOBAL__.ops_cached.$gwx1_12
}
function gz$gwx1_13(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_13)return __WXML_GLOBAL__.ops_cached.$gwx1_13
__WXML_GLOBAL__.ops_cached.$gwx1_13=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_13);return __WXML_GLOBAL__.ops_cached.$gwx1_13
}
function gz$gwx1_14(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_14)return __WXML_GLOBAL__.ops_cached.$gwx1_14
__WXML_GLOBAL__.ops_cached.$gwx1_14=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_14);return __WXML_GLOBAL__.ops_cached.$gwx1_14
}
function gz$gwx1_15(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_15)return __WXML_GLOBAL__.ops_cached.$gwx1_15
__WXML_GLOBAL__.ops_cached.$gwx1_15=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_15);return __WXML_GLOBAL__.ops_cached.$gwx1_15
}
function gz$gwx1_16(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_16)return __WXML_GLOBAL__.ops_cached.$gwx1_16
__WXML_GLOBAL__.ops_cached.$gwx1_16=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-55a2df39'])
Z([[9],[[8],'auto',[1,false]],[[8],'use',[1,false]]])
Z([3,'100%'])
Z(z[2])
Z([3,'418e3d59-1'])
Z([[4],[[5],[1,'default']]])
Z([[4],[[5],[[5],[[5],[1,'page']],[1,'data-v-55a2df39']],[[2,'?:'],[[7],[3,'change_pop_show']],[1,'project_data scroll-lock'],[1,'project_data']]]])
Z([3,'top data-v-55a2df39'])
Z([3,'__e'])
Z([3,'timeIn data-v-55a2df39'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'timeTap']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z(z[9])
Z(z[9])
Z([3,'surround'])
Z(z[1])
Z([[9],[[9],[[8],'height',[1,'40rpx']],[[8],'paddingTop',[1,'8rpx']]],[[8],'paddingBottom',[1,'10rpx']]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^change']],[[4],[[5],[[4],[[5],[1,'change']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'value']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([1,true])
Z([3,'#fff'])
Z([3,'请选择时间'])
Z([[7],[3,'value']])
Z([[2,'+'],[[2,'+'],[1,'418e3d59-2'],[1,',']],[1,'418e3d59-1']])
Z([[2,'=='],[[7],[3,'statusId']],[1,4]])
Z([[7],[3,'noticeURL']])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l3']])
Z(z[26])
Z([3,'itemduleindex'])
Z([3,'itemdule'])
Z([[6],[[7],[3,'item']],[3,'l2']])
Z(z[30])
Z(z[9])
Z([[4],[[5],[[5],[1,'data-v-55a2df39']],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'id']],[1,undefined]],[1,'bannerColor_a'],[1,'bannerColor']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goGame']],[[4],[[5],[[5],[1,'$0']],[1,'$1']]]],[[4],[[5],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[2,'+'],[[2,'+'],[1,'schedule.'],[[7],[3,'index']]],[1,'']]],[1,'']],[[7],[3,'itemduleindex']]]]]]],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'matchInfoList.ground_name']],[1,'']],[[7],[3,'index']]],[1,'name']]]]]]]]]]]]]]])
Z([[2,'+'],[[2,'+'],[1,'background-color:'],[[2,'+'],[1,''],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'color']]]],[1,';']])
Z([[2,'!=='],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'group_id']],[1,undefined]])
Z(z[1])
Z([[2,'>='],[[7],[3,'itemduleindex']],[1,3]])
Z([3,'matchbottom data-v-55a2df39'])
Z([[2,'+'],[[2,'+'],[1,'background-color:'],[[2,'?:'],[[2,'&&'],[[2,'>='],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'bstatus']],[1,2]],[[2,'>='],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'status']],[1,2]]],[[2,'+'],[1,''],[[7],[3,'themeSubColor']]],[1,'#fff']]],[1,';']])
Z([[4],[[5],[[5],[[5],[1,'action']],[1,'data-v-55a2df39']],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'name_a']],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'win_site']]],[1,'namefz_a'],[1,'namefz']]]])
Z([[2,'!'],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'team_name_a']]])
Z(z[1])
Z(z[9])
Z([3,'name_a data-v-55a2df39'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'tapNameA']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[2,'+'],[[2,'+'],[1,'schedule.'],[[7],[3,'index']]],[1,'']]],[1,'']],[[7],[3,'itemduleindex']]]]]]]]]]]]]]]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'waiver_user']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'waiver_user']],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'sign_id_a']]]])
Z([[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'one_limit_a']])
Z([3,'score data-v-55a2df39'])
Z(z[26])
Z([3,'score'])
Z([[6],[[7],[3,'itemdule']],[3,'l0']])
Z(z[26])
Z([[2,'!=='],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'top']],[1,'']])
Z([[2,'&&'],[[2,'<'],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'top']],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'bot']]],[[2,'!=='],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'tiebreak']],[1,'']]])
Z(z[26])
Z(z[53])
Z([[6],[[7],[3,'itemdule']],[3,'l1']])
Z(z[26])
Z([[2,'!=='],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'bot']],[1,'']])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'top']],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'bot']]],[[2,'!=='],[[6],[[6],[[7],[3,'score']],[3,'$orig']],[3,'tiebreak']],[1,'']]])
Z([[4],[[5],[[5],[[5],[1,'action']],[1,'data-v-55a2df39']],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'name_b']],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'win_site']]],[1,'namefz_a'],[1,'namefz']]]])
Z([[2,'!'],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'team_name_b']]])
Z(z[1])
Z([3,'height:88rpx;'])
Z(z[9])
Z(z[47])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'tapNameB']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[2,'+'],[[2,'+'],[1,'schedule.'],[[7],[3,'index']]],[1,'']]],[1,'']],[[7],[3,'itemduleindex']]]]]]]]]]]]]]]])
Z([[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'waiver_user']],[1,0]],[[2,'=='],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'waiver_user']],[[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'sign_id_b']]]])
Z([[6],[[6],[[7],[3,'itemdule']],[3,'$orig']],[3,'one_limit_b']])
Z([[7],[3,'isMore']])
Z(z[0])
Z(z[9])
Z(z[1])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([3,'center'])
Z([[7],[3,'canvasPhoto']])
Z([[2,'+'],[[2,'+'],[1,'418e3d59-3'],[1,',']],[1,'418e3d59-1']])
Z(z[6])
Z(z[0])
Z(z[9])
Z([3,'team_big data-v-55a2df39'])
Z(z[19])
Z(z[19])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]]])
Z(z[78])
Z([[7],[3,'poshow']])
Z([[2,'+'],[[2,'+'],[1,'418e3d59-4'],[1,',']],[1,'418e3d59-1']])
Z(z[6])
Z(z[9])
Z([3,'team data-v-55a2df39'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'e2']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([3,'team_index'])
Z([3,'team'])
Z([[6],[[7],[3,'$root']],[3,'l6']])
Z(z[95])
Z([3,'team_li data-v-55a2df39'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'team']],[3,'$orig']],[3,'waiver_user']],[[2,'=='],[[6],[[6],[[7],[3,'team']],[3,'$orig']],[3,'sign_id_a']],[[6],[[6],[[7],[3,'team']],[3,'$orig']],[3,'waiver_user']]]])
Z([[2,'!='],[[6],[[6],[[7],[3,'team']],[3,'$orig']],[3,'live_url']],[1,'']])
Z(z[9])
Z(z[1])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goLiveUrl']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[[5],[1,'team_platoon']],[1,'']],[[7],[3,'team_index']]],[1,'live_url']]]]]]]]]]]]]]])
Z([3,'line-height:12vw;width:8vw;text-align:center;position:absolute;left:5.333vw;'])
Z([[6],[[6],[[7],[3,'team']],[3,'$orig']],[3,'live_url']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'team']],[3,'$orig']],[3,'waiver_user']],[[2,'=='],[[6],[[6],[[7],[3,'team']],[3,'$orig']],[3,'sign_id_b']],[[6],[[6],[[7],[3,'team']],[3,'$orig']],[3,'waiver_user']]]])
Z(z[0])
Z(z[9])
Z(z[9])
Z(z[9])
Z(z[1])
Z(z[19])
Z([[7],[3,'columns']])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e3']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'e4']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'confirm']]]]]]]]])
Z(z[19])
Z([[7],[3,'timeShow']])
Z([3,'10'])
Z([[2,'+'],[[2,'+'],[1,'418e3d59-5'],[1,',']],[1,'418e3d59-1']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_16);return __WXML_GLOBAL__.ops_cached.$gwx1_16
}
function gz$gwx1_17(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_17)return __WXML_GLOBAL__.ops_cached.$gwx1_17
__WXML_GLOBAL__.ops_cached.$gwx1_17=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-23aa04a0'])
Z([3,'topnav data-v-23aa04a0'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'titleName']])
Z([3,'2b736705-1'])
Z([[9],[[9],[[9],[[8],'color',[1,'#000']],[[8],'fontWeight',[1,'700']]],[[8],'fontSize',[1,'36rpx']]],[[8],'zIndex',[1,2]]])
Z(z[2])
Z([3,'__e'])
Z(z[0])
Z([[7],[3,'tabId']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'tabSwitch']]]]]]]]])
Z([[9],[[9],[[9],[[8],'color',[1,'#000']],[[8],'fontWeight',[1,'700']]],[[8],'fontSize',[1,'30rpx']]],[[8],'zIndex',[1,2]]])
Z([3,'18rpx'])
Z([[7],[3,'themeColor']])
Z([3,'14'])
Z([3,'40'])
Z([[7],[3,'list1']])
Z([3,'2b736705-2'])
Z([[7],[3,'userToken']])
Z(z[0])
Z([[2,'=='],[[7],[3,'tabId']],[1,0]])
Z(z[2])
Z([3,'data-v-23aa04a0 vue-ref'])
Z([[7],[3,'comId']])
Z([3,'warwatch'])
Z([[7],[3,'statusId']])
Z([3,'2b736705-3'])
Z([[2,'=='],[[7],[3,'tabId']],[1,1]])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'match'])
Z([3,'2b736705-4'])
Z([[2,'=='],[[7],[3,'tabId']],[1,2]])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'2b736705-5'])
Z([[2,'=='],[[7],[3,'tabId']],[1,3]])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'2b736705-6'])
Z([[2,'=='],[[7],[3,'tabId']],[1,4]])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'2b736705-7'])
Z(z[0])
Z(z[21])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'2b736705-8'])
Z(z[28])
Z(z[2])
Z(z[23])
Z(z[24])
Z(z[25])
Z(z[26])
Z([3,'2b736705-9'])
Z(z[34])
Z(z[2])
Z(z[0])
Z(z[24])
Z(z[32])
Z([3,'2b736705-10'])
Z(z[39])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'2b736705-11'])
Z(z[44])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'2b736705-12'])
Z(z[2])
Z(z[8])
Z(z[0])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'650rpx']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([3,'center'])
Z([1,14])
Z([[7],[3,'showNotice']])
Z([3,'2b736705-13'])
Z([[4],[[5],[1,'default']]])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,3]])
Z(z[8])
Z([3,'alink data-v-23aa04a0'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'livePage']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'noticeObj.url']]]]]]]]]]])
Z([[7],[3,'liveShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_17);return __WXML_GLOBAL__.ops_cached.$gwx1_17
}
function gz$gwx1_18(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_18)return __WXML_GLOBAL__.ops_cached.$gwx1_18
__WXML_GLOBAL__.ops_cached.$gwx1_18=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showif']])
Z([3,'data-v-274815a3'])
Z([3,'background-color:#f8f8f8;'])
Z([3,'__l'])
Z(z[1])
Z([3,'300'])
Z([3,'image'])
Z([[7],[3,'swiperList']])
Z([3,'5e08a64a-1'])
Z([3,'750'])
Z(z[3])
Z(z[1])
Z([1,true])
Z([3,' '])
Z([3,'5e08a64a-2'])
Z([3,'matchBanner data-v-274815a3'])
Z([[9],[[9],[[9],[[8],'color',[1,'#000']],[[8],'fontWeight',[1,'700']]],[[8],'fontSize',[1,'36rpx']]],[[8],'zIndex',[1,2]]])
Z(z[3])
Z([3,'__e'])
Z(z[1])
Z([[7],[3,'tabId']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'tabSwitch']]]]]]]]])
Z([[9],[[9],[[9],[[8],'color',[1,'#bbbbbb']],[[8],'fontWeight',[1,'700']]],[[8],'fontSize',[1,'36rpx']]],[[8],'zIndex',[1,2]]])
Z([3,'18rpx'])
Z([[7],[3,'themeColor']])
Z([3,'14'])
Z([3,'52'])
Z([[7],[3,'list1']])
Z([3,'5e08a64a-3'])
Z([[2,'||'],[[2,'=='],[[7],[3,'user_type']],[1,1]],[[2,'=='],[[7],[3,'user_type']],[1,3]]])
Z([[2,'=='],[[7],[3,'tabId']],[1,0]])
Z([3,'index'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[31])
Z([3,'matchList data-v-274815a3'])
Z([[2,'+'],[[2,'+'],[1,'background-color:'],[[2,'?:'],[[2,'=='],[[2,'%'],[[7],[3,'index']],[1,2]],[1,0]],[[2,'+'],[1,''],[[7],[3,'themeSubColor']]],[1,'rgba(181, 128, 66, 0.1200)']]],[1,';']])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'price']])
Z([3,'matchBottom data-v-274815a3'])
Z(z[1])
Z([3,'font-size:22rpx;color:#414141;'])
Z([[2,'!='],[[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'limit']],[1,0]])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'age']])
Z(z[3])
Z(z[18])
Z(z[1])
Z([[2,'+'],[1,''],[[7],[3,'themeColor']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'goSignup']],[[4],[[5],[1,'$0']]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'com_project']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([[6],[[7],[3,'item']],[3,'m1']])
Z([1,false])
Z([3,'circle'])
Z([3,'small'])
Z([[2,'?:'],[[2,'>='],[[7],[3,'newTime']],[[7],[3,'overTime']]],[1,'报名已结束'],[[2,'?:'],[[2,'<'],[[7],[3,'newTime']],[[7],[3,'oldTime']]],[1,'报名未开始'],[1,'报名']]])
Z([3,'primary'])
Z([[2,'+'],[1,'5e08a64a-4-'],[[7],[3,'index']]])
Z([[2,'=='],[[7],[3,'tabId']],[1,1]])
Z(z[3])
Z(z[18])
Z(z[1])
Z([[7],[3,'matchContent']])
Z(z[49])
Z([[4],[[5],[[4],[[5],[[5],[1,'^linkTap']],[[4],[[5],[[4],[[5],[1,'tapparse']]]]]]]]])
Z([3,'5e08a64a-5'])
Z(z[3])
Z(z[18])
Z(z[1])
Z([[9],[[9],[[8],'width',[1,'660rpx']],[[8],'height',[1,'640rpx']]],[[8],'borderRadius',[1,'12rpx']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z(z[49])
Z(z[49])
Z([3,'center'])
Z([[7],[3,'showNotice']])
Z([3,'5e08a64a-6'])
Z([[4],[[5],[1,'default']]])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,3]])
Z(z[18])
Z([3,'alink data-v-274815a3'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'livePage']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'noticeObj.url']]]]]]]]]]])
Z([[7],[3,'liveShow']])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_18);return __WXML_GLOBAL__.ops_cached.$gwx1_18
}
function gz$gwx1_19(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_19)return __WXML_GLOBAL__.ops_cached.$gwx1_19
__WXML_GLOBAL__.ops_cached.$gwx1_19=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-0d80e8ac'])
Z([3,'fc97b180-1'])
Z([[4],[[5],[1,'left']]])
Z(z[1])
Z([3,'left'])
Z([3,'__e'])
Z([3,'flex_c data-v-0d80e8ac'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'leftClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[0])
Z(z[1])
Z([3,'#000'])
Z([3,'arrow-left'])
Z([3,'32'])
Z([[2,'+'],[[2,'+'],[1,'fc97b180-2'],[1,',']],[1,'fc97b180-1']])
Z([3,'500'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_19);return __WXML_GLOBAL__.ops_cached.$gwx1_19
}
function gz$gwx1_20(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_20)return __WXML_GLOBAL__.ops_cached.$gwx1_20
__WXML_GLOBAL__.ops_cached.$gwx1_20=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'have data-v-3d63ad6d'])
Z([3,'__l'])
Z([3,'data-v-3d63ad6d'])
Z([[6],[[7],[3,'detail']],[3,'name']])
Z([3,'27a33abb-1'])
Z(z[1])
Z([3,'battle data-v-3d63ad6d'])
Z([[7],[3,'detail']])
Z([[7],[3,'not_shadow']])
Z([3,'27a33abb-2'])
Z([[2,'=='],[[7],[3,'selected']],[1,0]])
Z(z[2])
Z([3,'padding-bottom:250rpx;padding:0 30rpx;background-color:#fafafa;'])
Z([[7],[3,'show']])
Z([[2,'!'],[[7],[3,'show']]])
Z([[2,'=='],[[7],[3,'selected']],[1,1]])
Z(z[2])
Z([3,'padding-bottom:250rpx;'])
Z([[7],[3,'display']])
Z([3,'index'])
Z([3,'match'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[19])
Z([3,'name_ data-v-3d63ad6d'])
Z([3,'width:34%;'])
Z([[2,'>='],[[6],[[7],[3,'match']],[3,'g0']],[1,0]])
Z([[2,'>='],[[6],[[7],[3,'match']],[3,'g1']],[1,0]])
Z([[2,'=='],[[7],[3,'selected']],[1,2]])
Z([3,'aces_title data-v-3d63ad6d'])
Z([[6],[[6],[[7],[3,'player']],[1,0]],[3,'age']])
Z([[6],[[6],[[7],[3,'player']],[1,1]],[3,'age']])
Z(z[1])
Z([3,'__e'])
Z(z[32])
Z(z[32])
Z(z[2])
Z([1,true])
Z([[7],[3,'tabs']])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'e1']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'pickerconfirm']]]]]]]]])
Z(z[36])
Z([[7],[3,'pickshow']])
Z([3,'10'])
Z([3,'27a33abb-3'])
Z(z[1])
Z(z[32])
Z(z[32])
Z(z[32])
Z(z[2])
Z(z[36])
Z([[7],[3,'disk']])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e2']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'e3']]]]]]]],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'nameconfirm']]]]]]]]])
Z(z[36])
Z([[7],[3,'nameshow']])
Z(z[41])
Z([3,'27a33abb-4'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_20);return __WXML_GLOBAL__.ops_cached.$gwx1_20
}
function gz$gwx1_21(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_21)return __WXML_GLOBAL__.ops_cached.$gwx1_21
__WXML_GLOBAL__.ops_cached.$gwx1_21=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx1_21);return __WXML_GLOBAL__.ops_cached.$gwx1_21
}
function gz$gwx1_22(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_22)return __WXML_GLOBAL__.ops_cached.$gwx1_22
__WXML_GLOBAL__.ops_cached.$gwx1_22=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page data-v-9a4f7c78'])
Z([3,'transparent'])
Z([3,'__l'])
Z([3,'data-v-9a4f7c78'])
Z([1,false])
Z([1,true])
Z(z[5])
Z([3,'机构申请'])
Z([3,'905475de-1'])
Z([[4],[[5],[1,'left']]])
Z(z[3])
Z([3,'left'])
Z([3,'__e'])
Z([3,'left flex_c data-v-9a4f7c78'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'leftClick']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[2])
Z(z[3])
Z([3,'#323233'])
Z([3,'arrow-left'])
Z([3,'40'])
Z([[2,'+'],[[2,'+'],[1,'905475de-2'],[1,',']],[1,'905475de-1']])
Z([3,'cell-group data-v-9a4f7c78'])
Z(z[2])
Z([3,'data-v-9a4f7c78 vue-ref'])
Z([3,'form1'])
Z([3,'toast'])
Z(z[11])
Z([3,'180'])
Z([[7],[3,'userInfo']])
Z([[7],[3,'rules']])
Z([3,'905475de-3'])
Z([[4],[[5],[1,'default']]])
Z(z[2])
Z(z[5])
Z(z[3])
Z([3,'机构名称'])
Z([3,'name'])
Z(z[5])
Z([[2,'+'],[[2,'+'],[1,'905475de-4'],[1,',']],[1,'905475de-3']])
Z(z[31])
Z(z[2])
Z(z[12])
Z([3,'none'])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'name']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'userInfo']]]]]]]]]]])
Z([3,'#ffffff'])
Z(z[11])
Z([3,'请输入机构名称'])
Z([[6],[[7],[3,'userInfo']],[3,'name']])
Z([[2,'+'],[[2,'+'],[1,'905475de-5'],[1,',']],[1,'905475de-4']])
Z(z[2])
Z(z[5])
Z(z[3])
Z([3,'负责人姓名'])
Z([3,'major'])
Z(z[5])
Z([[2,'+'],[[2,'+'],[1,'905475de-6'],[1,',']],[1,'905475de-3']])
Z(z[31])
Z(z[2])
Z(z[12])
Z(z[42])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'major']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'userInfo']]]]]]]]]]])
Z(z[11])
Z([3,'请输入负责人姓名'])
Z([[6],[[7],[3,'userInfo']],[3,'major']])
Z([[2,'+'],[[2,'+'],[1,'905475de-7'],[1,',']],[1,'905475de-6']])
Z(z[2])
Z(z[5])
Z(z[3])
Z([3,'负责人联系方式'])
Z([3,'major_phone'])
Z(z[5])
Z([[2,'+'],[[2,'+'],[1,'905475de-8'],[1,',']],[1,'905475de-3']])
Z(z[31])
Z(z[2])
Z(z[12])
Z(z[42])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'major_phone']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'userInfo']]]]]]]]]]])
Z(z[11])
Z([3,'请输入负责人联系方式'])
Z([[6],[[7],[3,'userInfo']],[3,'major_phone']])
Z([[2,'+'],[[2,'+'],[1,'905475de-9'],[1,',']],[1,'905475de-8']])
Z(z[2])
Z(z[5])
Z(z[3])
Z([3,'负责人邮箱'])
Z([3,'email'])
Z(z[5])
Z([[2,'+'],[[2,'+'],[1,'905475de-10'],[1,',']],[1,'905475de-3']])
Z(z[31])
Z(z[2])
Z(z[12])
Z(z[42])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'email']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'userInfo']]]]]]]]]]])
Z(z[11])
Z([3,'请输入负责人邮箱'])
Z([[6],[[7],[3,'userInfo']],[3,'email']])
Z([[2,'+'],[[2,'+'],[1,'905475de-11'],[1,',']],[1,'905475de-10']])
Z(z[2])
Z(z[5])
Z(z[3])
Z([3,'机构简介'])
Z([3,'info'])
Z(z[5])
Z([[2,'+'],[[2,'+'],[1,'905475de-12'],[1,',']],[1,'905475de-3']])
Z(z[31])
Z(z[2])
Z(z[12])
Z(z[42])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'$0']],[1,'info']],[1,'$event']],[[4],[[5]]]]]],[[4],[[5],[1,'userInfo']]]]]]]]]]])
Z([3,'200'])
Z(z[11])
Z([3,'请输入机构简介'])
Z([[6],[[7],[3,'userInfo']],[3,'info']])
Z([[2,'+'],[[2,'+'],[1,'905475de-13'],[1,',']],[1,'905475de-12']])
Z(z[2])
Z(z[5])
Z(z[3])
Z([3,'机构logo'])
Z([3,'logo'])
Z(z[5])
Z([[2,'+'],[[2,'+'],[1,'905475de-14'],[1,',']],[1,'905475de-3']])
Z(z[31])
Z(z[2])
Z(z[12])
Z(z[12])
Z(z[3])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^afterRead']],[[4],[[5],[[4],[[5],[1,'afterRead1']]]]]]]],[[4],[[5],[[5],[1,'^delete']],[[4],[[5],[[4],[[5],[1,'deletePic1']]]]]]]]])
Z([[7],[3,'fileList1']])
Z([1,1])
Z(z[5])
Z([[2,'+'],[[2,'+'],[1,'905475de-15'],[1,',']],[1,'905475de-14']])
Z(z[2])
Z(z[5])
Z(z[3])
Z([3,'资质证明'])
Z([3,'image'])
Z(z[5])
Z([[2,'+'],[[2,'+'],[1,'905475de-16'],[1,',']],[1,'905475de-3']])
Z(z[31])
Z(z[2])
Z(z[12])
Z(z[12])
Z(z[3])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^afterRead']],[[4],[[5],[[4],[[5],[1,'afterRead']]]]]]]],[[4],[[5],[[5],[1,'^delete']],[[4],[[5],[[4],[[5],[1,'deletePic']]]]]]]]])
Z([[7],[3,'fileList']])
Z(z[133])
Z(z[5])
Z([[2,'+'],[[2,'+'],[1,'905475de-17'],[1,',']],[1,'905475de-16']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'userInfo']],[[2,'=='],[[7],[3,'userStatus']],[1,2]]],[[6],[[7],[3,'userInfo']],[3,'id']]])
Z(z[5])
Z(z[2])
Z(z[12])
Z(z[3])
Z([[4],[[5],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'textRejected']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z(z[5])
Z([3,'-1'])
Z([3,' font-size: 28rpx;'])
Z([[7],[3,'textRejected']])
Z([3,'905475de-18'])
Z([3,'bottom flex_c data-v-9a4f7c78'])
Z([[2,'=='],[[7],[3,'userStatus']],[1,2]])
Z([[2,'=='],[[7],[3,'userStatus']],[1,0]])
Z([[2,'=='],[[7],[3,'userStatus']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_22);return __WXML_GLOBAL__.ops_cached.$gwx1_22
}
function gz$gwx1_23(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_23)return __WXML_GLOBAL__.ops_cached.$gwx1_23
__WXML_GLOBAL__.ops_cached.$gwx1_23=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-detail _div data-v-25bddffc'])
Z([3,'__l'])
Z([3,'data-v-25bddffc'])
Z([[7],[3,'title']])
Z([3,'1e45f985-1'])
Z([3,'_div data-v-25bddffc'])
Z([3,'width:100%;height:100%;overflow:auto;position:relative;top:-30rpx;'])
Z([[7],[3,'notice']])
Z(z[1])
Z([3,'battle data-v-25bddffc'])
Z([[7],[3,'battleList']])
Z([3,'1e45f985-2'])
Z([[2,'=='],[[6],[[7],[3,'$root']],[3,'g0']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g1']],[1,5]])
Z([3,'__e'])
Z([3,'fixed _div data-v-25bddffc'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z(z[2])
Z([3,'wx'])
Z([3,'upgrade'])
Z([3,'1e45f985-3'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_23);return __WXML_GLOBAL__.ops_cached.$gwx1_23
}
function gz$gwx1_24(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_24)return __WXML_GLOBAL__.ops_cached.$gwx1_24
__WXML_GLOBAL__.ops_cached.$gwx1_24=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-2234293b'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'title']])
Z([3,'36e7cba2-1'])
Z([3,'page-body data-v-2234293b'])
Z([3,'user-container data-v-2234293b'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'form']],[[6],[[7],[3,'form']],[3,'yuliu4']]],[[2,'!=='],[[6],[[7],[3,'form']],[3,'yuliu4']],[1,'']]])
Z([3,'gender data-v-2234293b'])
Z([[2,'=='],[[6],[[7],[3,'form']],[3,'sex']],[1,0]])
Z([[2,'=='],[[6],[[7],[3,'form']],[3,'sex']],[1,1]])
Z([3,'row data-v-2234293b'])
Z([3,'tips data-v-2234293b'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'m0']],[1,0]])
Z(z[1])
Z(z[0])
Z([3,'#FF4C3F'])
Z([3,'arrow-upward'])
Z([3,'16rpx'])
Z([3,'36e7cba2-2'])
Z(z[1])
Z(z[0])
Z([3,'#056608'])
Z([3,'arrow-downward'])
Z(z[18])
Z([3,'36e7cba2-3'])
Z(z[12])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'m2']],[1,0]])
Z(z[1])
Z(z[0])
Z(z[16])
Z(z[17])
Z(z[18])
Z([3,'36e7cba2-4'])
Z(z[1])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[18])
Z([3,'36e7cba2-5'])
Z([3,'match-container data-v-2234293b'])
Z(z[1])
Z([3,'cidChartLevel'])
Z([3,'lv-echarts data-v-2234293b vue-ref'])
Z([3,'refChartLevel'])
Z([[7],[3,'ec']])
Z([1,true])
Z([3,'idChartLevel'])
Z([[2,'+'],[[2,'+'],[1,'display:'],[[2,'?:'],[[7],[3,'showCharts']],[1,';'],[1,'none;']]],[1,';']])
Z([3,'36e7cba2-6'])
Z([3,'content data-v-2234293b'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g2']],[1,0]])
Z([3,'idx'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z(z[52])
Z([[6],[[6],[[7],[3,'item']],[3,'$orig']],[3,'level']])
Z(z[12])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'m4']],[1,0]])
Z(z[1])
Z(z[0])
Z(z[16])
Z(z[17])
Z(z[18])
Z([[2,'+'],[1,'36e7cba2-7-'],[[7],[3,'idx']]])
Z(z[1])
Z(z[0])
Z(z[22])
Z(z[23])
Z(z[18])
Z([[2,'+'],[1,'36e7cba2-8-'],[[7],[3,'idx']]])
Z(z[1])
Z(z[0])
Z([3,'100rpx'])
Z([3,'50rpx'])
Z([3,'data'])
Z([3,'未查询到记录'])
Z([3,'30rpx'])
Z([3,'36e7cba2-9'])
Z([[2,'>'],[[6],[[7],[3,'$root']],[3,'g4']],[1,0]])
Z(z[1])
Z(z[0])
Z([3,'26rpx'])
Z([3,'28rpx'])
Z([[6],[[7],[3,'matchTypeConfig']],[3,'moreStatus']])
Z([3,'36e7cba2-10'])
Z(z[1])
Z([3,'__e'])
Z(z[87])
Z([3,'data-v-2234293b vue-ref'])
Z([[7],[3,'typeData']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'confirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'cancel']]]]]]]]])
Z([3,'uPicker'])
Z([3,'label'])
Z([[7],[3,'showType']])
Z([3,'36e7cba2-11'])
Z(z[1])
Z(z[87])
Z(z[87])
Z(z[89])
Z([[6],[[7],[3,'levelTimeRangeConfig']],[3,'options']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'levelTimeRangeConfirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'levelTimeRangeCancel']]]]]]]]])
Z([3,'refLevelTimeRange'])
Z(z[93])
Z([[6],[[7],[3,'levelTimeRangeConfig']],[3,'show']])
Z([3,'36e7cba2-12'])
Z(z[1])
Z(z[87])
Z(z[87])
Z(z[89])
Z([[6],[[7],[3,'matchTypeConfig']],[3,'typeOptions']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'matchTypeConfirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'matchTypeCancel']]]]]]]]])
Z([3,'refMatchTypeRange'])
Z(z[93])
Z([[6],[[7],[3,'matchTypeConfig']],[3,'typeShow']])
Z([3,'36e7cba2-13'])
Z(z[1])
Z(z[87])
Z(z[87])
Z(z[89])
Z([[6],[[7],[3,'matchTypeConfig']],[3,'monthOptions']])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^confirm']],[[4],[[5],[[4],[[5],[1,'matchMonthConfirm']]]]]]]],[[4],[[5],[[5],[1,'^cancel']],[[4],[[5],[[4],[[5],[1,'matchMonthCancel']]]]]]]]])
Z([3,'refMatchMonthOptions'])
Z(z[93])
Z([[6],[[7],[3,'matchTypeConfig']],[3,'monthShow']])
Z([1,10])
Z([3,'36e7cba2-14'])
Z(z[1])
Z(z[0])
Z([[8],'backgroundColor',[1,'#d2e9db']])
Z([[8],'color',[1,'#ffffff']])
Z([3,'circle'])
Z([[7],[3,'scrollTop']])
Z([3,'36e7cba2-15'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_24);return __WXML_GLOBAL__.ops_cached.$gwx1_24
}
function gz$gwx1_25(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_25)return __WXML_GLOBAL__.ops_cached.$gwx1_25
__WXML_GLOBAL__.ops_cached.$gwx1_25=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__l'])
Z([3,'data-v-1ce9322d'])
Z([3,'球员中心'])
Z([3,'4e58a001-1'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_25);return __WXML_GLOBAL__.ops_cached.$gwx1_25
}
function gz$gwx1_26(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_26)return __WXML_GLOBAL__.ops_cached.$gwx1_26
__WXML_GLOBAL__.ops_cached.$gwx1_26=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'signup data-v-bd317896'])
Z([3,'__l'])
Z([3,'data-v-bd317896'])
Z([3,'报名'])
Z([3,'66a13fcb-1'])
Z(z[2])
Z([3,'padding:20rpx;'])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'formLabel']])
Z(z[7])
Z([[2,'!'],[[7],[3,'formtBoool']]])
Z([[7],[3,'index']])
Z(z[1])
Z([3,'__e'])
Z(z[2])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleFormChange']],[[4],[[5],[[4],[[5],[[5],[1,'handleFormChange']],[[4],[[5],[[5],[1,'$event']],[[7],[3,'index']]]]]]]]]]]])
Z([[6],[[7],[3,'form']],[[7],[3,'index']]])
Z([[6],[[7],[3,'formLabel']],[[7],[3,'index']]])
Z([[2,'+'],[1,'form'],[[7],[3,'index']]])
Z([[6],[[7],[3,'form']],[3,'group']])
Z([[6],[[7],[3,'form']],[3,'group_type']])
Z([[7],[3,'signArr']])
Z([[2,'+'],[1,'66a13fcb-2-'],[[7],[3,'index']]])
Z([[7],[3,'isAddFlag']])
Z(z[14])
Z([3,'add-btn data-v-bd317896'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'addForm']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z(z[1])
Z(z[2])
Z([1,true])
Z([3,'circle'])
Z([3,'small'])
Z([3,'添加'])
Z([3,'error'])
Z([3,'66a13fcb-3'])
Z(z[1])
Z(z[14])
Z(z[2])
Z([[2,'+'],[1,''],[[7],[3,'themeColor']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'handleSubmit']]]]]]]]])
Z([[7],[3,'disable']])
Z(z[31])
Z([3,'66a13fcb-4'])
Z([[4],[[5],[1,'default']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_26);return __WXML_GLOBAL__.ops_cached.$gwx1_26
}
function gz$gwx1_27(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_27)return __WXML_GLOBAL__.ops_cached.$gwx1_27
__WXML_GLOBAL__.ops_cached.$gwx1_27=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-34ff4268'])
Z([3,'__l'])
Z(z[0])
Z([3,'报名成功单'])
Z([3,'34436509-1'])
Z([3,'bannerList data-v-34ff4268'])
Z([3,'#fff'])
Z(z[1])
Z([3,'__e'])
Z(z[8])
Z([3,'#DDDDDD'])
Z(z[0])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^search']],[[4],[[5],[[4],[[5],[1,'search']]]]]]]],[[4],[[5],[[5],[1,'^input']],[[4],[[5],[[4],[[5],[[5],[1,'__set_model']],[[4],[[5],[[5],[[5],[[5],[1,'']],[1,'keyword']],[1,'$event']],[[4],[[5]]]]]]]]]]]]])
Z([3,'60'])
Z([3,'请输入运动员名称关键字'])
Z([3,'40'])
Z([1,false])
Z([[7],[3,'keyword']])
Z([3,'34436509-2'])
Z([[6],[[7],[3,'$root']],[3,'g0']])
Z(z[1])
Z(z[8])
Z(z[0])
Z([[4],[[5],[[4],[[5],[[5],[1,'^scrolltolower']],[[4],[[5],[[4],[[5],[1,'scrolltolower']]]]]]]]])
Z([3,'50'])
Z([3,'34436509-3'])
Z([[4],[[5],[1,'default']]])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'indexList']])
Z(z[27])
Z(z[1])
Z(z[0])
Z([[2,'+'],[[2,'+'],[[2,'+'],[1,'34436509-4-'],[[7],[3,'index']]],[1,',']],[1,'34436509-3']])
Z(z[26])
})(__WXML_GLOBAL__.ops_cached.$gwx1_27);return __WXML_GLOBAL__.ops_cached.$gwx1_27
}
function gz$gwx1_28(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_28)return __WXML_GLOBAL__.ops_cached.$gwx1_28
__WXML_GLOBAL__.ops_cached.$gwx1_28=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'data-v-12d3d0a0'])
Z([3,'topnav data-v-12d3d0a0'])
Z([3,'__l'])
Z(z[0])
Z([[7],[3,'titleName']])
Z([3,'55debfb3-1'])
Z([[9],[[9],[[9],[[8],'color',[1,'#000']],[[8],'fontWeight',[1,'700']]],[[8],'fontSize',[1,'36rpx']]],[[8],'zIndex',[1,2]]])
Z(z[2])
Z([3,'__e'])
Z(z[0])
Z([[7],[3,'tabId']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[1,'tabSwitch']]]]]]]]])
Z([[9],[[9],[[9],[[8],'color',[1,'#000']],[[8],'fontWeight',[1,'700']]],[[8],'fontSize',[1,'30rpx']]],[[8],'zIndex',[1,2]]])
Z([3,'18rpx'])
Z([[7],[3,'themeColor']])
Z([3,'14'])
Z([3,'40'])
Z([[7],[3,'list1']])
Z([3,'55debfb3-2'])
Z([[2,'!'],[[7],[3,'userToken']]])
Z(z[0])
Z([[2,'=='],[[7],[3,'tabId']],[1,0]])
Z(z[2])
Z(z[0])
Z([[7],[3,'comId']])
Z([3,'55debfb3-3'])
Z([[2,'=='],[[7],[3,'tabId']],[1,1]])
Z(z[2])
Z([3,'data-v-12d3d0a0 vue-ref'])
Z(z[24])
Z([3,'signForm'])
Z([[7],[3,'source']])
Z([3,'55debfb3-4'])
Z([[2,'=='],[[7],[3,'tabId']],[1,2]])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'55debfb3-5'])
Z([[2,'=='],[[7],[3,'tabId']],[1,3]])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'55debfb3-6'])
Z([[2,'=='],[[7],[3,'tabId']],[1,4]])
Z(z[2])
Z(z[28])
Z(z[24])
Z([3,'warwatch'])
Z([[7],[3,'statusId']])
Z([3,'55debfb3-7'])
Z(z[0])
Z(z[21])
Z(z[2])
Z(z[28])
Z(z[24])
Z(z[30])
Z(z[31])
Z([3,'55debfb3-8'])
Z(z[26])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'55debfb3-9'])
Z(z[33])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'55debfb3-10'])
Z(z[38])
Z(z[2])
Z(z[28])
Z(z[24])
Z(z[47])
Z(z[48])
Z([3,'55debfb3-11'])
Z(z[43])
Z(z[2])
Z(z[0])
Z(z[24])
Z([3,'55debfb3-12'])
Z(z[2])
Z(z[8])
Z(z[0])
Z([[9],[[8],'width',[1,'600rpx']],[[8],'height',[1,'600rpx']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^close']],[[4],[[5],[[4],[[5],[1,'e0']]]]]]]]])
Z([3,'center'])
Z([[7],[3,'showNotice']])
Z([3,'55debfb3-13'])
Z([[4],[[5],[1,'default']]])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,1]])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'noticeObj']],[3,'type']],[1,3]])
Z(z[8])
Z([3,'alink data-v-12d3d0a0'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'livePage']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'noticeObj.url']]]]]]]]]]])
Z([[7],[3,'liveShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_28);return __WXML_GLOBAL__.ops_cached.$gwx1_28
}
function gz$gwx1_29(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_29)return __WXML_GLOBAL__.ops_cached.$gwx1_29
__WXML_GLOBAL__.ops_cached.$gwx1_29=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'platoon_list']])
Z(z[0])
Z([[2,'=='],[[7],[3,'index']],[[7],[3,'isShowChild']]])
Z([3,'__l'])
Z([3,'__e'])
Z([[2,'+'],[1,''],[[7],[3,'themeColor']]])
Z([[4],[[5],[[4],[[5],[[5],[1,'^click']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'submit']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'index']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'platoon_list']],[1,'']],[[7],[3,'index']]]]]]]]]]]]]]]])
Z([1,false])
Z([3,'circle'])
Z([3,'small'])
Z([3,'提交'])
Z([3,'primary'])
Z([[2,'+'],[1,'0e0206fc-1-'],[[7],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_29);return __WXML_GLOBAL__.ops_cached.$gwx1_29
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/match/components/battle.wxml','./pages/match/components/matchdetail.wxml','./pages/match/components/matchgoing.wxml','./pages/match/components/notice.wxml','./pages/match/components/notstart.wxml','./pages/match/components/over.wxml','./pages/match/components/roundForm.wxml','./pages/match/components/roundNumber.wxml','./pages/match/components/roundswiper.wxml','./pages/match/components/score.wxml','./pages/match/components/signForm.wxml','./pages/match/components/signup-form.wxml','./pages/match/components/tabs.wxml','./pages/match/components/teamTabs.wxml','./pages/match/components/uni-ec-canvas/uni-ec-canvas.wxml','./pages/match/components/warwatch.wxml','./pages/match/contest.wxml','./pages/match/eventDetails.wxml','./pages/match/frequentOperation.wxml','./pages/match/have.wxml','./pages/match/index.wxml','./pages/match/instApply.wxml','./pages/match/matchdeatilgoing.wxml','./pages/match/player.wxml','./pages/match/playinfo.wxml','./pages/match/signup.wxml','./pages/match/successful.wxml','./pages/match/summary.wxml','./pages/match/teamForm.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_mz(z,'view',['bindtap',1,'class',1,'data-event-opts',2],[],e,s,gg)
var oD=_n('text')
_rz(z,oD,'class',4,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
var cI=_n('text')
_rz(z,cI,'class',6,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,7,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,8,e,s,gg)){lK.wxVkey=1
var tM=_v()
_(lK,tM)
if(_oz(z,9,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,10,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(fE,cI)
}
var cF=_v()
_(oD,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
var eN=_mz(z,'text',['bindtap',12,'class',1,'data-event-opts',2],[],e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,15,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,16,e,s,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(cF,eN)
}
var hG=_v()
_(oD,hG)
if(_oz(z,17,e,s,gg)){hG.wxVkey=1
var xQ=_mz(z,'text',['bindtap',18,'class',1,'data-event-opts',2],[],e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,21,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,22,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(hG,xQ)
}
var oH=_v()
_(oD,oH)
if(_oz(z,23,e,s,gg)){oH.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,oD)
var cT=_n('view')
_rz(z,cT,'class',24,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,25,e,s,gg)){hU.wxVkey=1
}
var cW=_v()
_(cT,cW)
var oX=function(aZ,lY,t1,gg){
var b3=_v()
_(t1,b3)
if(_oz(z,30,aZ,lY,gg)){b3.wxVkey=1
var o4=_v()
_(b3,o4)
if(_oz(z,31,aZ,lY,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
}
b3.wxXCkey=1
return t1
}
cW.wxXCkey=2
_2z(z,28,oX,e,s,gg,cW,'round_nums','index','index')
var oV=_v()
_(cT,oV)
if(_oz(z,32,e,s,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
oV.wxXCkey=1
_(xC,cT)
_(oB,xC)
var x5=_mz(z,'view',['bindtap',33,'class',1,'data-event-opts',2],[],e,s,gg)
var o6=_n('text')
_rz(z,o6,'class',36,e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,37,e,s,gg)){f7.wxVkey=1
var oBB=_mz(z,'text',['bindtap',38,'class',1,'data-event-opts',2],[],e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,41,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(oBB,aDB)
if(_oz(z,42,e,s,gg)){aDB.wxVkey=1
var tEB=_v()
_(aDB,tEB)
if(_oz(z,43,e,s,gg)){tEB.wxVkey=1
}
tEB.wxXCkey=1
}
lCB.wxXCkey=1
aDB.wxXCkey=1
_(f7,oBB)
}
var c8=_v()
_(o6,c8)
if(_oz(z,44,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(o6,h9)
if(_oz(z,45,e,s,gg)){h9.wxVkey=1
var eFB=_mz(z,'text',['bindtap',46,'class',1,'data-event-opts',2],[],e,s,gg)
var bGB=_v()
_(eFB,bGB)
if(_oz(z,49,e,s,gg)){bGB.wxVkey=1
}
var oHB=_v()
_(eFB,oHB)
if(_oz(z,50,e,s,gg)){oHB.wxVkey=1
}
bGB.wxXCkey=1
oHB.wxXCkey=1
_(h9,eFB)
}
var o0=_v()
_(o6,o0)
if(_oz(z,51,e,s,gg)){o0.wxVkey=1
var xIB=_mz(z,'text',['bindtap',52,'class',1,'data-event-opts',2],[],e,s,gg)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,55,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,56,e,s,gg)){fKB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
_(o0,xIB)
}
var cAB=_v()
_(o6,cAB)
if(_oz(z,57,e,s,gg)){cAB.wxVkey=1
}
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
cAB.wxXCkey=1
_(x5,o6)
var cLB=_n('view')
_rz(z,cLB,'class',58,e,s,gg)
var hMB=_v()
_(cLB,hMB)
if(_oz(z,59,e,s,gg)){hMB.wxVkey=1
}
var cOB=_v()
_(cLB,cOB)
var oPB=function(aRB,lQB,tSB,gg){
var bUB=_v()
_(tSB,bUB)
if(_oz(z,64,aRB,lQB,gg)){bUB.wxVkey=1
var oVB=_v()
_(bUB,oVB)
if(_oz(z,65,aRB,lQB,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
}
bUB.wxXCkey=1
return tSB
}
cOB.wxXCkey=2
_2z(z,62,oPB,e,s,gg,cOB,'round_num','index','index')
var oNB=_v()
_(cLB,oNB)
if(_oz(z,66,e,s,gg)){oNB.wxVkey=1
}
hMB.wxXCkey=1
oNB.wxXCkey=1
_(x5,cLB)
_(oB,x5)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx1_2()
var oXB=_n('view')
_rz(z,oXB,'class',0,e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,1,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,2,e,s,gg)){cZB.wxVkey=1
}
var h1B=_n('view')
_rz(z,h1B,'class',3,e,s,gg)
var o2B=_mz(z,'battle',['bind:__l',4,'class',1,'match',2,'vueId',3],[],e,s,gg)
_(h1B,o2B)
var c3B=_n('view')
_rz(z,c3B,'class',8,e,s,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,9,e,s,gg)){o4B.wxVkey=1
}
var l5B=_v()
_(c3B,l5B)
if(_oz(z,10,e,s,gg)){l5B.wxVkey=1
}
o4B.wxXCkey=1
l5B.wxXCkey=1
_(h1B,c3B)
_(oXB,h1B)
fYB.wxXCkey=1
cZB.wxXCkey=1
_(r,oXB)
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
var m2=function(e,s,r,gg){
var z=gz$gwx1_3()
var t7B=_v()
_(r,t7B)
var e8B=function(o0B,b9B,xAC,gg){
var fCC=_n('view')
_rz(z,fCC,'class',4,o0B,b9B,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,5,o0B,b9B,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,6,o0B,b9B,gg)){hEC.wxVkey=1
}
var oFC=_n('view')
_rz(z,oFC,'class',7,o0B,b9B,gg)
var cGC=_mz(z,'battle',['bind:__l',8,'class',1,'match',2,'vueId',3],[],o0B,b9B,gg)
_(oFC,cGC)
var oHC=_n('view')
_rz(z,oHC,'class',12,o0B,b9B,gg)
var lIC=_v()
_(oHC,lIC)
if(_oz(z,13,o0B,b9B,gg)){lIC.wxVkey=1
}
var aJC=_v()
_(oHC,aJC)
if(_oz(z,14,o0B,b9B,gg)){aJC.wxVkey=1
}
lIC.wxXCkey=1
aJC.wxXCkey=1
_(oFC,oHC)
_(fCC,oFC)
cDC.wxXCkey=1
hEC.wxXCkey=1
_(xAC,fCC)
return xAC
}
t7B.wxXCkey=4
_2z(z,2,e8B,e,s,gg,t7B,'match','index','index')
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx1_4()
var eLC=_mz(z,'mescroll-uni',['bind:__l',0,'class',1,'down',1,'height',2,'up',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var bMC=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var oNC=_mz(z,'navbar',['bind:__l',9,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(bMC,oNC)
var xOC=_n('view')
_rz(z,xOC,'class',13,e,s,gg)
var hSC=_mz(z,'u-tabs',['activeStyle',14,'bind:__l',1,'bind:click',2,'class',3,'current',4,'data-event-opts',5,'inactiveStyle',6,'lineBottom',7,'lineColor',8,'lineHeight',9,'lineWidth',10,'list',11,'vueId',12],[],e,s,gg)
_(xOC,hSC)
var oPC=_v()
_(xOC,oPC)
if(_oz(z,27,e,s,gg)){oPC.wxVkey=1
}
var fQC=_v()
_(xOC,fQC)
if(_oz(z,28,e,s,gg)){fQC.wxVkey=1
var oTC=_v()
_(fQC,oTC)
var cUC=function(lWC,oVC,aXC,gg){
var eZC=_mz(z,'view',['class',33,'style',1],[],lWC,oVC,gg)
var b1C=_v()
_(eZC,b1C)
if(_oz(z,35,lWC,oVC,gg)){b1C.wxVkey=1
}
var o2C=_n('view')
_rz(z,o2C,'class',36,lWC,oVC,gg)
var x3C=_mz(z,'view',['class',37,'style',1],[],lWC,oVC,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,39,lWC,oVC,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,40,lWC,oVC,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(o2C,x3C)
var c6C=_mz(z,'view',['class',41,'style',1],[],lWC,oVC,gg)
var o8C=_mz(z,'u-button',['bind:__l',43,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'disabled',5,'hairline',6,'shape',7,'size',8,'text',9,'type',10,'vueId',11],[],lWC,oVC,gg)
_(c6C,o8C)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,55,lWC,oVC,gg)){h7C.wxVkey=1
var c9C=_mz(z,'u-button',['bind:__l',56,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'disabled',5,'hairline',6,'shape',7,'size',8,'text',9,'type',10,'vueId',11],[],lWC,oVC,gg)
_(h7C,c9C)
}
h7C.wxXCkey=1
h7C.wxXCkey=3
_(o2C,c6C)
_(eZC,o2C)
b1C.wxXCkey=1
_(aXC,eZC)
return aXC
}
oTC.wxXCkey=4
_2z(z,31,cUC,e,s,gg,oTC,'item','index','index')
}
var cRC=_v()
_(xOC,cRC)
if(_oz(z,68,e,s,gg)){cRC.wxVkey=1
var o0C=_mz(z,'u-parse',['bind:__l',69,'class',1,'content',2,'vueId',3],[],e,s,gg)
_(cRC,o0C)
}
oPC.wxXCkey=1
fQC.wxXCkey=1
fQC.wxXCkey=3
cRC.wxXCkey=1
cRC.wxXCkey=3
_(bMC,xOC)
_(eLC,bMC)
var lAD=_mz(z,'u-popup',['bind:__l',73,'bind:close',1,'class',2,'customStyle',3,'data-event-opts',4,'mode',5,'round',6,'show',7,'vueId',8,'vueSlots',9],[],e,s,gg)
var aBD=_n('view')
_rz(z,aBD,'class',83,e,s,gg)
var tCD=_mz(z,'u--form',['bind:__l',84,'class',1,'errorType',2,'labelPosition',3,'labelWidth',4,'model',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var eDD=_mz(z,'u-form-item',['bind:__l',92,'borderBottom',1,'class',2,'label',3,'prop',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var bED=_mz(z,'u--input',['bind:__l',99,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'maxlength',6,'placeholder',7,'value',8,'vueId',9],[],e,s,gg)
_(eDD,bED)
_(tCD,eDD)
var oFD=_mz(z,'u-form-item',['bind:__l',109,'borderBottom',1,'class',2,'label',3,'maxlength',4,'prop',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var xGD=_mz(z,'u--input',['bind:__l',117,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'placeholder',6,'value',7,'vueId',8],[],e,s,gg)
_(oFD,xGD)
_(tCD,oFD)
_(aBD,tCD)
var oHD=_mz(z,'u-button',['bind:__l',126,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'disabled',5,'hairline',6,'shape',7,'size',8,'text',9,'type',10,'vueId',11],[],e,s,gg)
_(aBD,oHD)
var fID=_mz(z,'u-button',['bind:__l',138,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'disabled',5,'hairline',6,'shape',7,'size',8,'text',9,'type',10,'vueId',11],[],e,s,gg)
_(aBD,fID)
_(lAD,aBD)
_(eLC,lAD)
_(r,eLC)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx1_5()
var hKD=_mz(z,'mescroll-uni',['bind:__l',0,'bind:down',1,'bind:init',1,'bind:up',2,'class',3,'data-event-opts',4,'data-ref',5,'down',6,'height',7,'up',8,'vueId',9,'vueSlots',10],[],e,s,gg)
var oLD=_n('view')
_rz(z,oLD,'class',12,e,s,gg)
var cMD=_n('view')
_rz(z,cMD,'class',13,e,s,gg)
var lOD=_n('view')
_rz(z,lOD,'class',14,e,s,gg)
var aPD=_mz(z,'u--input',['bind:__l',15,'bind:confirm',1,'bind:input',2,'class',3,'customStyle',4,'data-event-opts',5,'placeholder',6,'value',7,'vueId',8],[],e,s,gg)
_(lOD,aPD)
var tQD=_mz(z,'view',['catchtap',24,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var eRD=_mz(z,'u--input',['bind:__l',28,'bind:input',1,'class',2,'customStyle',3,'data-event-opts',4,'disabled',5,'disabledColor',6,'value',7,'vueId',8],[],e,s,gg)
_(tQD,eRD)
_(lOD,tQD)
_(cMD,lOD)
var oND=_v()
_(cMD,oND)
if(_oz(z,37,e,s,gg)){oND.wxVkey=1
var bSD=_v()
_(oND,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_n('view')
_rz(z,hYD,'class',42,oVD,xUD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,43,oVD,xUD,gg)){oZD.wxVkey=1
}
var c1D=_v()
_(hYD,c1D)
if(_oz(z,44,oVD,xUD,gg)){c1D.wxVkey=1
}
var o2D=_n('view')
_rz(z,o2D,'class',45,oVD,xUD,gg)
var a4D=_mz(z,'battle',['bind:__l',46,'class',1,'match',2,'vueId',3],[],oVD,xUD,gg)
_(o2D,a4D)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,50,oVD,xUD,gg)){l3D.wxVkey=1
}
l3D.wxXCkey=1
_(hYD,o2D)
oZD.wxXCkey=1
c1D.wxXCkey=1
_(fWD,hYD)
return fWD
}
bSD.wxXCkey=4
_2z(z,40,oTD,e,s,gg,bSD,'match','index','id')
}
else{oND.wxVkey=2
}
oND.wxXCkey=1
oND.wxXCkey=3
_(oLD,cMD)
var t5D=_mz(z,'u-picker',['bind:__l',51,'bind:cancel',1,'bind:close',2,'bind:confirm',3,'class',4,'closeOnClickOverlay',5,'columns',6,'data-event-opts',7,'immediateChange',8,'show',9,'visibleItemCount',10,'vueId',11],[],e,s,gg)
_(oLD,t5D)
_(hKD,oLD)
_(r,hKD)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
var m5=function(e,s,r,gg){
var z=gz$gwx1_6()
var b7D=_mz(z,'mescroll-uni',['bind:__l',0,'bind:down',1,'bind:init',1,'bind:up',2,'class',3,'data-event-opts',4,'data-ref',5,'down',6,'height',7,'up',8,'vueId',9,'vueSlots',10],[],e,s,gg)
var o8D=_n('view')
_rz(z,o8D,'class',12,e,s,gg)
var x9D=_n('view')
_rz(z,x9D,'class',13,e,s,gg)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,14,e,s,gg)){o0D.wxVkey=1
var cBE=_n('view')
_rz(z,cBE,'class',15,e,s,gg)
var hCE=_mz(z,'u--input',['bind:__l',16,'bind:confirm',1,'bind:input',2,'class',3,'customStyle',4,'data-event-opts',5,'placeholder',6,'value',7,'vueId',8],[],e,s,gg)
_(cBE,hCE)
var oDE=_mz(z,'view',['catchtap',25,'class',1,'data-event-opts',2,'style',3],[],e,s,gg)
var cEE=_mz(z,'u--input',['bind:__l',29,'bind:input',1,'class',2,'customStyle',3,'data-event-opts',4,'disabled',5,'disabledColor',6,'value',7,'vueId',8],[],e,s,gg)
_(oDE,cEE)
_(cBE,oDE)
_(o0D,cBE)
}
var fAE=_v()
_(x9D,fAE)
if(_oz(z,38,e,s,gg)){fAE.wxVkey=1
var oFE=_v()
_(fAE,oFE)
var lGE=function(tIE,aHE,eJE,gg){
var oLE=_n('view')
_rz(z,oLE,'class',43,tIE,aHE,gg)
var xME=_v()
_(oLE,xME)
if(_oz(z,44,tIE,aHE,gg)){xME.wxVkey=1
}
var oNE=_v()
_(oLE,oNE)
if(_oz(z,45,tIE,aHE,gg)){oNE.wxVkey=1
}
var fOE=_n('view')
_rz(z,fOE,'class',46,tIE,aHE,gg)
var cPE=_mz(z,'battle',['bind:__l',47,'class',1,'match',2,'vueId',3],[],tIE,aHE,gg)
_(fOE,cPE)
var hQE=_n('view')
_rz(z,hQE,'class',51,tIE,aHE,gg)
var cSE=_n('view')
_rz(z,cSE,'class',52,tIE,aHE,gg)
var oTE=_v()
_(cSE,oTE)
if(_oz(z,53,tIE,aHE,gg)){oTE.wxVkey=1
}
var lUE=_v()
_(cSE,lUE)
if(_oz(z,54,tIE,aHE,gg)){lUE.wxVkey=1
}
oTE.wxXCkey=1
lUE.wxXCkey=1
_(hQE,cSE)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,55,tIE,aHE,gg)){oRE.wxVkey=1
}
oRE.wxXCkey=1
_(fOE,hQE)
_(oLE,fOE)
xME.wxXCkey=1
oNE.wxXCkey=1
_(eJE,oLE)
return eJE
}
oFE.wxXCkey=4
_2z(z,41,lGE,e,s,gg,oFE,'match','index','id')
}
else{fAE.wxVkey=2
}
o0D.wxXCkey=1
o0D.wxXCkey=3
fAE.wxXCkey=1
fAE.wxXCkey=3
_(o8D,x9D)
var aVE=_mz(z,'u-picker',['bind:__l',56,'bind:cancel',1,'bind:close',2,'bind:confirm',3,'class',4,'closeOnClickOverlay',5,'columns',6,'data-event-opts',7,'immediateChange',8,'show',9,'visibleItemCount',10,'vueId',11],[],e,s,gg)
_(o8D,aVE)
_(b7D,o8D)
_(r,b7D)
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
var m6=function(e,s,r,gg){
var z=gz$gwx1_7()
var eXE=_v()
_(r,eXE)
var bYE=function(x1E,oZE,o2E,gg){
var c4E=_n('view')
_rz(z,c4E,'class',4,x1E,oZE,gg)
var h5E=_v()
_(c4E,h5E)
var o6E=function(o8E,c7E,l9E,gg){
var tAF=_v()
_(l9E,tAF)
if(_oz(z,9,o8E,c7E,gg)){tAF.wxVkey=1
}
tAF.wxXCkey=1
return l9E
}
h5E.wxXCkey=2
_2z(z,7,o6E,x1E,oZE,gg,h5E,'item','el_index','id')
var eBF=_v()
_(c4E,eBF)
var bCF=function(xEF,oDF,oFF,gg){
var cHF=_mz(z,'view',['class',14,'style',1],[],xEF,oDF,gg)
var hIF=_v()
_(cHF,hIF)
if(_oz(z,16,xEF,oDF,gg)){hIF.wxVkey=1
}
var lMF=_mz(z,'view',['bindtap',17,'class',1,'data-event-opts',2,'style',3],[],xEF,oDF,gg)
var aNF=_v()
_(lMF,aNF)
if(_oz(z,21,xEF,oDF,gg)){aNF.wxVkey=1
}
var tOF=_v()
_(lMF,tOF)
if(_oz(z,22,xEF,oDF,gg)){tOF.wxVkey=1
}
aNF.wxXCkey=1
tOF.wxXCkey=1
_(cHF,lMF)
var ePF=_v()
_(cHF,ePF)
var bQF=function(xSF,oRF,oTF,gg){
var cVF=_mz(z,'view',['class',27,'style',1],[],xSF,oRF,gg)
var hWF=_v()
_(cVF,hWF)
if(_oz(z,29,xSF,oRF,gg)){hWF.wxVkey=1
}
var oXF=_v()
_(cVF,oXF)
if(_oz(z,30,xSF,oRF,gg)){oXF.wxVkey=1
var cYF=_v()
_(oXF,cYF)
var oZF=function(a2F,l1F,t3F,gg){
var b5F=_n('view')
_rz(z,b5F,'class',35,a2F,l1F,gg)
var o6F=_v()
_(b5F,o6F)
if(_oz(z,36,a2F,l1F,gg)){o6F.wxVkey=1
var x7F=_n('view')
_rz(z,x7F,'class',37,a2F,l1F,gg)
var o8F=_v()
_(x7F,o8F)
var f9F=function(hAG,c0F,oBG,gg){
var oDG=_v()
_(oBG,oDG)
if(_oz(z,42,hAG,c0F,gg)){oDG.wxVkey=1
}
oDG.wxXCkey=1
return oBG
}
o8F.wxXCkey=2
_2z(z,40,f9F,a2F,l1F,gg,o8F,'currentScore','currentScoreIndex','currentScoreIndex')
var lEG=_v()
_(x7F,lEG)
var aFG=function(eHG,tGG,bIG,gg){
var xKG=_mz(z,'view',['class',47,'style',1],[],eHG,tGG,gg)
var fMG=_v()
_(xKG,fMG)
var cNG=function(oPG,hOG,cQG,gg){
var lSG=_v()
_(cQG,lSG)
if(_oz(z,53,oPG,hOG,gg)){lSG.wxVkey=1
}
lSG.wxXCkey=1
return cQG
}
fMG.wxXCkey=2
_2z(z,51,cNG,eHG,tGG,gg,fMG,'team_item_currentScore','team_item_currentScoreIndex','team_item_currentScoreIndex')
var oLG=_v()
_(xKG,oLG)
if(_oz(z,54,eHG,tGG,gg)){oLG.wxVkey=1
}
oLG.wxXCkey=1
_(bIG,xKG)
return bIG
}
lEG.wxXCkey=2
_2z(z,45,aFG,a2F,l1F,gg,lEG,'team_currentScore','team_currentScoreIndex','team_currentScoreIndex')
_(o6F,x7F)
}
else{o6F.wxVkey=2
var aTG=_v()
_(o6F,aTG)
if(_oz(z,55,a2F,l1F,gg)){aTG.wxVkey=1
var tUG=_mz(z,'view',['class',56,'style',1],[],a2F,l1F,gg)
var eVG=_v()
_(tUG,eVG)
var bWG=function(xYG,oXG,oZG,gg){
var c2G=_v()
_(oZG,c2G)
if(_oz(z,62,xYG,oXG,gg)){c2G.wxVkey=1
}
c2G.wxXCkey=1
return oZG
}
eVG.wxXCkey=2
_2z(z,60,bWG,a2F,l1F,gg,eVG,'currentScore','currentScoreIndex','currentScoreIndex')
var h3G=_v()
_(tUG,h3G)
var o4G=function(o6G,c5G,l7G,gg){
var t9G=_mz(z,'view',['class',67,'style',1],[],o6G,c5G,gg)
var bAH=_v()
_(t9G,bAH)
var oBH=function(oDH,xCH,fEH,gg){
var hGH=_v()
_(fEH,hGH)
if(_oz(z,73,oDH,xCH,gg)){hGH.wxVkey=1
}
hGH.wxXCkey=1
return fEH
}
bAH.wxXCkey=2
_2z(z,71,oBH,o6G,c5G,gg,bAH,'team_item_currentScore','team_item_currentScoreIndex','team_item_currentScoreIndex')
var e0G=_v()
_(t9G,e0G)
if(_oz(z,74,o6G,c5G,gg)){e0G.wxVkey=1
}
e0G.wxXCkey=1
_(l7G,t9G)
return l7G
}
h3G.wxXCkey=2
_2z(z,65,o4G,a2F,l1F,gg,h3G,'team_currentScore','team_currentScoreIndex','team_currentScoreIndex')
_(aTG,tUG)
}
else{aTG.wxVkey=2
}
aTG.wxXCkey=1
}
o6F.wxXCkey=1
_(t3F,b5F)
return t3F
}
cYF.wxXCkey=2
_2z(z,33,oZF,xSF,oRF,gg,cYF,'score','scoreIndex','scoreIndex')
}
hWF.wxXCkey=1
oXF.wxXCkey=1
_(oTF,cVF)
return oTF
}
ePF.wxXCkey=2
_2z(z,25,bQF,xEF,oDF,gg,ePF,'site','siteIndex','id')
var oJF=_v()
_(cHF,oJF)
if(_oz(z,75,xEF,oDF,gg)){oJF.wxVkey=1
var oHH=_v()
_(oJF,oHH)
if(_oz(z,76,xEF,oDF,gg)){oHH.wxVkey=1
}
oHH.wxXCkey=1
}
else{oJF.wxVkey=2
var cIH=_v()
_(oJF,cIH)
if(_oz(z,77,xEF,oDF,gg)){cIH.wxVkey=1
}
cIH.wxXCkey=1
}
var cKF=_v()
_(cHF,cKF)
if(_oz(z,78,xEF,oDF,gg)){cKF.wxVkey=1
}
var oLF=_v()
_(cHF,oLF)
if(_oz(z,79,xEF,oDF,gg)){oLF.wxVkey=1
}
hIF.wxXCkey=1
oJF.wxXCkey=1
cKF.wxXCkey=1
oLF.wxXCkey=1
_(oFF,cHF)
return oFF
}
eBF.wxXCkey=2
_2z(z,12,bCF,x1E,oZE,gg,eBF,'item','index','id')
_(o2E,c4E)
return o2E
}
eXE.wxXCkey=2
_2z(z,2,bYE,e,s,gg,eXE,'el','i','name')
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
d_[x[7]]={}
var m7=function(e,s,r,gg){
var z=gz$gwx1_8()
var lKH=_n('view')
_rz(z,lKH,'class',0,e,s,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,1,e,s,gg)){aLH.wxVkey=1
var oPH=_v()
_(aLH,oPH)
var xQH=function(fSH,oRH,cTH,gg){
var oVH=_n('view')
_rz(z,oVH,'class',6,fSH,oRH,gg)
var cWH=_mz(z,'text',['bindtap',7,'class',1,'data-event-opts',2],[],fSH,oRH,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,10,fSH,oRH,gg)){oXH.wxVkey=1
}
var lYH=_v()
_(cWH,lYH)
if(_oz(z,11,fSH,oRH,gg)){lYH.wxVkey=1
}
var aZH=_v()
_(cWH,aZH)
if(_oz(z,12,fSH,oRH,gg)){aZH.wxVkey=1
}
var t1H=_v()
_(cWH,t1H)
if(_oz(z,13,fSH,oRH,gg)){t1H.wxVkey=1
}
var e2H=_v()
_(cWH,e2H)
if(_oz(z,14,fSH,oRH,gg)){e2H.wxVkey=1
}
var b3H=_v()
_(cWH,b3H)
if(_oz(z,15,fSH,oRH,gg)){b3H.wxVkey=1
}
var o4H=_v()
_(cWH,o4H)
if(_oz(z,16,fSH,oRH,gg)){o4H.wxVkey=1
}
var x5H=_v()
_(cWH,x5H)
if(_oz(z,17,fSH,oRH,gg)){x5H.wxVkey=1
}
var o6H=_v()
_(cWH,o6H)
if(_oz(z,18,fSH,oRH,gg)){o6H.wxVkey=1
}
oXH.wxXCkey=1
lYH.wxXCkey=1
aZH.wxXCkey=1
t1H.wxXCkey=1
e2H.wxXCkey=1
b3H.wxXCkey=1
o4H.wxXCkey=1
x5H.wxXCkey=1
o6H.wxXCkey=1
_(oVH,cWH)
var f7H=_n('view')
_rz(z,f7H,'class',19,fSH,oRH,gg)
var h9H=_v()
_(f7H,h9H)
var o0H=function(oBI,cAI,lCI,gg){
var tEI=_v()
_(lCI,tEI)
if(_oz(z,24,oBI,cAI,gg)){tEI.wxVkey=1
var eFI=_v()
_(tEI,eFI)
if(_oz(z,25,oBI,cAI,gg)){eFI.wxVkey=1
}
eFI.wxXCkey=1
}
tEI.wxXCkey=1
return lCI
}
h9H.wxXCkey=2
_2z(z,22,o0H,fSH,oRH,gg,h9H,'round_nums','index','index')
var c8H=_v()
_(f7H,c8H)
if(_oz(z,26,fSH,oRH,gg)){c8H.wxVkey=1
}
c8H.wxXCkey=1
_(oVH,f7H)
_(cTH,oVH)
return cTH
}
oPH.wxXCkey=2
_2z(z,4,xQH,e,s,gg,oPH,'match','index','index')
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,27,e,s,gg)){tMH.wxVkey=1
var bGI=_v()
_(tMH,bGI)
var oHI=function(oJI,xII,fKI,gg){
var hMI=_mz(z,'view',['class',32,'style',1],[],oJI,xII,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,34,oJI,xII,gg)){oNI.wxVkey=1
}
var cOI=_n('view')
_rz(z,cOI,'class',35,oJI,xII,gg)
var oPI=_mz(z,'text',['bindtap',36,'class',1,'data-event-opts',2],[],oJI,xII,gg)
var lQI=_v()
_(oPI,lQI)
if(_oz(z,39,oJI,xII,gg)){lQI.wxVkey=1
}
var aRI=_v()
_(oPI,aRI)
if(_oz(z,40,oJI,xII,gg)){aRI.wxVkey=1
}
var tSI=_v()
_(oPI,tSI)
if(_oz(z,41,oJI,xII,gg)){tSI.wxVkey=1
}
var eTI=_v()
_(oPI,eTI)
if(_oz(z,42,oJI,xII,gg)){eTI.wxVkey=1
}
var bUI=_v()
_(oPI,bUI)
if(_oz(z,43,oJI,xII,gg)){bUI.wxVkey=1
}
var oVI=_v()
_(oPI,oVI)
if(_oz(z,44,oJI,xII,gg)){oVI.wxVkey=1
}
var xWI=_v()
_(oPI,xWI)
if(_oz(z,45,oJI,xII,gg)){xWI.wxVkey=1
}
var oXI=_v()
_(oPI,oXI)
if(_oz(z,46,oJI,xII,gg)){oXI.wxVkey=1
}
var fYI=_v()
_(oPI,fYI)
if(_oz(z,47,oJI,xII,gg)){fYI.wxVkey=1
}
lQI.wxXCkey=1
aRI.wxXCkey=1
tSI.wxXCkey=1
eTI.wxXCkey=1
bUI.wxXCkey=1
oVI.wxXCkey=1
xWI.wxXCkey=1
oXI.wxXCkey=1
fYI.wxXCkey=1
_(cOI,oPI)
var cZI=_n('view')
_rz(z,cZI,'class',48,oJI,xII,gg)
var o2I=_v()
_(cZI,o2I)
var c3I=function(l5I,o4I,a6I,gg){
var e8I=_v()
_(a6I,e8I)
if(_oz(z,53,l5I,o4I,gg)){e8I.wxVkey=1
var b9I=_v()
_(e8I,b9I)
if(_oz(z,54,l5I,o4I,gg)){b9I.wxVkey=1
}
b9I.wxXCkey=1
}
e8I.wxXCkey=1
return a6I
}
o2I.wxXCkey=2
_2z(z,51,c3I,oJI,xII,gg,o2I,'round_nums','index','index')
var h1I=_v()
_(cZI,h1I)
if(_oz(z,55,oJI,xII,gg)){h1I.wxVkey=1
}
h1I.wxXCkey=1
_(cOI,cZI)
_(hMI,cOI)
var o0I=_n('view')
_rz(z,o0I,'class',56,oJI,xII,gg)
var xAJ=_mz(z,'text',['bindtap',57,'class',1,'data-event-opts',2],[],oJI,xII,gg)
var oBJ=_v()
_(xAJ,oBJ)
if(_oz(z,60,oJI,xII,gg)){oBJ.wxVkey=1
}
var fCJ=_v()
_(xAJ,fCJ)
if(_oz(z,61,oJI,xII,gg)){fCJ.wxVkey=1
}
var cDJ=_v()
_(xAJ,cDJ)
if(_oz(z,62,oJI,xII,gg)){cDJ.wxVkey=1
}
var hEJ=_v()
_(xAJ,hEJ)
if(_oz(z,63,oJI,xII,gg)){hEJ.wxVkey=1
}
var oFJ=_v()
_(xAJ,oFJ)
if(_oz(z,64,oJI,xII,gg)){oFJ.wxVkey=1
}
var cGJ=_v()
_(xAJ,cGJ)
if(_oz(z,65,oJI,xII,gg)){cGJ.wxVkey=1
}
var oHJ=_v()
_(xAJ,oHJ)
if(_oz(z,66,oJI,xII,gg)){oHJ.wxVkey=1
}
var lIJ=_v()
_(xAJ,lIJ)
if(_oz(z,67,oJI,xII,gg)){lIJ.wxVkey=1
}
var aJJ=_v()
_(xAJ,aJJ)
if(_oz(z,68,oJI,xII,gg)){aJJ.wxVkey=1
}
oBJ.wxXCkey=1
fCJ.wxXCkey=1
cDJ.wxXCkey=1
hEJ.wxXCkey=1
oFJ.wxXCkey=1
cGJ.wxXCkey=1
oHJ.wxXCkey=1
lIJ.wxXCkey=1
aJJ.wxXCkey=1
_(o0I,xAJ)
var tKJ=_n('view')
_rz(z,tKJ,'class',69,oJI,xII,gg)
var bMJ=_v()
_(tKJ,bMJ)
var oNJ=function(oPJ,xOJ,fQJ,gg){
var hSJ=_v()
_(fQJ,hSJ)
if(_oz(z,74,oPJ,xOJ,gg)){hSJ.wxVkey=1
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,75,oPJ,xOJ,gg)){oTJ.wxVkey=1
}
oTJ.wxXCkey=1
}
hSJ.wxXCkey=1
return fQJ
}
bMJ.wxXCkey=2
_2z(z,72,oNJ,oJI,xII,gg,bMJ,'score','index','index')
var eLJ=_v()
_(tKJ,eLJ)
if(_oz(z,76,oJI,xII,gg)){eLJ.wxVkey=1
}
eLJ.wxXCkey=1
_(o0I,tKJ)
_(hMI,o0I)
oNI.wxXCkey=1
_(fKI,hMI)
return fKI
}
bGI.wxXCkey=2
_2z(z,30,oHI,e,s,gg,bGI,'match','index','index')
}
var eNH=_v()
_(lKH,eNH)
if(_oz(z,77,e,s,gg)){eNH.wxVkey=1
var cUJ=_v()
_(eNH,cUJ)
var oVJ=function(aXJ,lWJ,tYJ,gg){
var b1J=_n('view')
_rz(z,b1J,'class',82,aXJ,lWJ,gg)
var o2J=_v()
_(b1J,o2J)
if(_oz(z,83,aXJ,lWJ,gg)){o2J.wxVkey=1
}
var x3J=_n('view')
_rz(z,x3J,'class',84,aXJ,lWJ,gg)
var o4J=_mz(z,'text',['bindtap',85,'class',1,'data-event-opts',2],[],aXJ,lWJ,gg)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,88,aXJ,lWJ,gg)){f5J.wxVkey=1
}
var c6J=_v()
_(o4J,c6J)
if(_oz(z,89,aXJ,lWJ,gg)){c6J.wxVkey=1
}
var h7J=_v()
_(o4J,h7J)
if(_oz(z,90,aXJ,lWJ,gg)){h7J.wxVkey=1
}
var o8J=_v()
_(o4J,o8J)
if(_oz(z,91,aXJ,lWJ,gg)){o8J.wxVkey=1
}
var c9J=_v()
_(o4J,c9J)
if(_oz(z,92,aXJ,lWJ,gg)){c9J.wxVkey=1
}
var o0J=_v()
_(o4J,o0J)
if(_oz(z,93,aXJ,lWJ,gg)){o0J.wxVkey=1
}
var lAK=_v()
_(o4J,lAK)
if(_oz(z,94,aXJ,lWJ,gg)){lAK.wxVkey=1
}
var aBK=_v()
_(o4J,aBK)
if(_oz(z,95,aXJ,lWJ,gg)){aBK.wxVkey=1
}
var tCK=_v()
_(o4J,tCK)
if(_oz(z,96,aXJ,lWJ,gg)){tCK.wxVkey=1
}
f5J.wxXCkey=1
c6J.wxXCkey=1
h7J.wxXCkey=1
o8J.wxXCkey=1
c9J.wxXCkey=1
o0J.wxXCkey=1
lAK.wxXCkey=1
aBK.wxXCkey=1
tCK.wxXCkey=1
_(x3J,o4J)
var eDK=_n('view')
_rz(z,eDK,'class',97,aXJ,lWJ,gg)
var oFK=_v()
_(eDK,oFK)
var xGK=function(fIK,oHK,cJK,gg){
var oLK=_v()
_(cJK,oLK)
if(_oz(z,102,fIK,oHK,gg)){oLK.wxVkey=1
var cMK=_v()
_(oLK,cMK)
if(_oz(z,103,fIK,oHK,gg)){cMK.wxVkey=1
}
cMK.wxXCkey=1
}
oLK.wxXCkey=1
return cJK
}
oFK.wxXCkey=2
_2z(z,100,xGK,aXJ,lWJ,gg,oFK,'round_nums','index','index')
var bEK=_v()
_(eDK,bEK)
if(_oz(z,104,aXJ,lWJ,gg)){bEK.wxVkey=1
}
bEK.wxXCkey=1
_(x3J,eDK)
_(b1J,x3J)
var oNK=_n('view')
_rz(z,oNK,'class',105,aXJ,lWJ,gg)
var lOK=_mz(z,'text',['bindtap',106,'class',1,'data-event-opts',2],[],aXJ,lWJ,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,109,aXJ,lWJ,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,110,aXJ,lWJ,gg)){tQK.wxVkey=1
}
var eRK=_v()
_(lOK,eRK)
if(_oz(z,111,aXJ,lWJ,gg)){eRK.wxVkey=1
}
var bSK=_v()
_(lOK,bSK)
if(_oz(z,112,aXJ,lWJ,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(lOK,oTK)
if(_oz(z,113,aXJ,lWJ,gg)){oTK.wxVkey=1
}
var xUK=_v()
_(lOK,xUK)
if(_oz(z,114,aXJ,lWJ,gg)){xUK.wxVkey=1
}
var oVK=_v()
_(lOK,oVK)
if(_oz(z,115,aXJ,lWJ,gg)){oVK.wxVkey=1
}
var fWK=_v()
_(lOK,fWK)
if(_oz(z,116,aXJ,lWJ,gg)){fWK.wxVkey=1
}
var cXK=_v()
_(lOK,cXK)
if(_oz(z,117,aXJ,lWJ,gg)){cXK.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
eRK.wxXCkey=1
bSK.wxXCkey=1
oTK.wxXCkey=1
xUK.wxXCkey=1
oVK.wxXCkey=1
fWK.wxXCkey=1
cXK.wxXCkey=1
_(oNK,lOK)
var hYK=_n('view')
_rz(z,hYK,'class',118,aXJ,lWJ,gg)
var c1K=_v()
_(hYK,c1K)
var o2K=function(a4K,l3K,t5K,gg){
var b7K=_v()
_(t5K,b7K)
if(_oz(z,123,a4K,l3K,gg)){b7K.wxVkey=1
var o8K=_v()
_(b7K,o8K)
if(_oz(z,124,a4K,l3K,gg)){o8K.wxVkey=1
}
o8K.wxXCkey=1
}
b7K.wxXCkey=1
return t5K
}
c1K.wxXCkey=2
_2z(z,121,o2K,aXJ,lWJ,gg,c1K,'score','index','index')
var oZK=_v()
_(hYK,oZK)
if(_oz(z,125,aXJ,lWJ,gg)){oZK.wxVkey=1
}
oZK.wxXCkey=1
_(oNK,hYK)
_(b1J,oNK)
o2J.wxXCkey=1
_(tYJ,b1J)
return tYJ
}
cUJ.wxXCkey=2
_2z(z,80,oVJ,e,s,gg,cUJ,'match','index','index')
}
var bOH=_v()
_(lKH,bOH)
if(_oz(z,126,e,s,gg)){bOH.wxVkey=1
var x9K=_v()
_(bOH,x9K)
var o0K=function(cBL,fAL,hCL,gg){
var cEL=_v()
_(hCL,cEL)
var oFL=function(aHL,lGL,tIL,gg){
var bKL=_v()
_(tIL,bKL)
var oLL=function(oNL,xML,fOL,gg){
var hQL=_n('view')
_rz(z,hQL,'class',139,oNL,xML,gg)
var oRL=_n('view')
_rz(z,oRL,'class',140,oNL,xML,gg)
var cSL=_mz(z,'text',['bindtap',141,'class',1,'data-event-opts',2],[],oNL,xML,gg)
var oTL=_v()
_(cSL,oTL)
if(_oz(z,144,oNL,xML,gg)){oTL.wxVkey=1
}
var lUL=_v()
_(cSL,lUL)
if(_oz(z,145,oNL,xML,gg)){lUL.wxVkey=1
}
var aVL=_v()
_(cSL,aVL)
if(_oz(z,146,oNL,xML,gg)){aVL.wxVkey=1
}
var tWL=_v()
_(cSL,tWL)
if(_oz(z,147,oNL,xML,gg)){tWL.wxVkey=1
}
var eXL=_v()
_(cSL,eXL)
if(_oz(z,148,oNL,xML,gg)){eXL.wxVkey=1
}
var bYL=_v()
_(cSL,bYL)
if(_oz(z,149,oNL,xML,gg)){bYL.wxVkey=1
}
var oZL=_v()
_(cSL,oZL)
if(_oz(z,150,oNL,xML,gg)){oZL.wxVkey=1
}
var x1L=_v()
_(cSL,x1L)
if(_oz(z,151,oNL,xML,gg)){x1L.wxVkey=1
}
var o2L=_v()
_(cSL,o2L)
if(_oz(z,152,oNL,xML,gg)){o2L.wxVkey=1
}
oTL.wxXCkey=1
lUL.wxXCkey=1
aVL.wxXCkey=1
tWL.wxXCkey=1
eXL.wxXCkey=1
bYL.wxXCkey=1
oZL.wxXCkey=1
x1L.wxXCkey=1
o2L.wxXCkey=1
_(oRL,cSL)
var f3L=_n('view')
_rz(z,f3L,'class',153,oNL,xML,gg)
var h5L=_v()
_(f3L,h5L)
var o6L=function(o8L,c7L,l9L,gg){
var tAM=_v()
_(l9L,tAM)
if(_oz(z,158,o8L,c7L,gg)){tAM.wxVkey=1
var eBM=_v()
_(tAM,eBM)
if(_oz(z,159,o8L,c7L,gg)){eBM.wxVkey=1
var bCM=_v()
_(eBM,bCM)
if(_oz(z,160,o8L,c7L,gg)){bCM.wxVkey=1
}
bCM.wxXCkey=1
}
eBM.wxXCkey=1
}
tAM.wxXCkey=1
return l9L
}
h5L.wxXCkey=2
_2z(z,156,o6L,oNL,xML,gg,h5L,'round_nums','scoreIndex','scoreIndex')
var c4L=_v()
_(f3L,c4L)
if(_oz(z,161,oNL,xML,gg)){c4L.wxVkey=1
}
c4L.wxXCkey=1
_(oRL,f3L)
_(hQL,oRL)
var oDM=_n('view')
_rz(z,oDM,'class',162,oNL,xML,gg)
var xEM=_mz(z,'text',['bindtap',163,'class',1,'data-event-opts',2],[],oNL,xML,gg)
var oFM=_v()
_(xEM,oFM)
if(_oz(z,166,oNL,xML,gg)){oFM.wxVkey=1
}
var fGM=_v()
_(xEM,fGM)
if(_oz(z,167,oNL,xML,gg)){fGM.wxVkey=1
}
var cHM=_v()
_(xEM,cHM)
if(_oz(z,168,oNL,xML,gg)){cHM.wxVkey=1
}
var hIM=_v()
_(xEM,hIM)
if(_oz(z,169,oNL,xML,gg)){hIM.wxVkey=1
}
var oJM=_v()
_(xEM,oJM)
if(_oz(z,170,oNL,xML,gg)){oJM.wxVkey=1
}
var cKM=_v()
_(xEM,cKM)
if(_oz(z,171,oNL,xML,gg)){cKM.wxVkey=1
}
var oLM=_v()
_(xEM,oLM)
if(_oz(z,172,oNL,xML,gg)){oLM.wxVkey=1
}
var lMM=_v()
_(xEM,lMM)
if(_oz(z,173,oNL,xML,gg)){lMM.wxVkey=1
}
var aNM=_v()
_(xEM,aNM)
if(_oz(z,174,oNL,xML,gg)){aNM.wxVkey=1
}
oFM.wxXCkey=1
fGM.wxXCkey=1
cHM.wxXCkey=1
hIM.wxXCkey=1
oJM.wxXCkey=1
cKM.wxXCkey=1
oLM.wxXCkey=1
lMM.wxXCkey=1
aNM.wxXCkey=1
_(oDM,xEM)
var tOM=_n('view')
_rz(z,tOM,'class',175,oNL,xML,gg)
var bQM=_v()
_(tOM,bQM)
var oRM=function(oTM,xSM,fUM,gg){
var hWM=_v()
_(fUM,hWM)
if(_oz(z,180,oTM,xSM,gg)){hWM.wxVkey=1
var oXM=_v()
_(hWM,oXM)
if(_oz(z,181,oTM,xSM,gg)){oXM.wxVkey=1
}
oXM.wxXCkey=1
}
hWM.wxXCkey=1
return fUM
}
bQM.wxXCkey=2
_2z(z,178,oRM,oNL,xML,gg,bQM,'score','index','index')
var ePM=_v()
_(tOM,ePM)
if(_oz(z,182,oNL,xML,gg)){ePM.wxVkey=1
}
ePM.wxXCkey=1
_(oDM,tOM)
_(hQL,oDM)
_(fOL,hQL)
return fOL
}
bKL.wxXCkey=2
_2z(z,137,oLL,aHL,lGL,gg,bKL,'matchs','index','index')
return tIL
}
cEL.wxXCkey=2
_2z(z,133,oFL,cBL,fAL,gg,cEL,'item','indexs','indexs')
return hCL
}
x9K.wxXCkey=2
_2z(z,129,o0K,e,s,gg,x9K,'items','indexa','indexa')
}
aLH.wxXCkey=1
tMH.wxXCkey=1
eNH.wxXCkey=1
bOH.wxXCkey=1
_(r,lKH)
return r
}
e_[x[7]]={f:m7,j:[],i:[],ti:[],ic:[]}
d_[x[8]]={}
var m8=function(e,s,r,gg){
var z=gz$gwx1_9()
var oZM=_v()
_(r,oZM)
if(_oz(z,0,e,s,gg)){oZM.wxVkey=1
var l1M=_n('view')
_rz(z,l1M,'class',1,e,s,gg)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,2,e,s,gg)){a2M.wxVkey=1
}
var e4M=_mz(z,'transition',['bind:__l',3,'class',1,'name',2,'vueId',3,'vueSlots',4],[],e,s,gg)
var b5M=_v()
_(e4M,b5M)
if(_oz(z,8,e,s,gg)){b5M.wxVkey=1
}
b5M.wxXCkey=1
_(l1M,e4M)
var t3M=_v()
_(l1M,t3M)
if(_oz(z,9,e,s,gg)){t3M.wxVkey=1
}
a2M.wxXCkey=1
t3M.wxXCkey=1
_(oZM,l1M)
}
oZM.wxXCkey=1
return r
}
e_[x[8]]={f:m8,j:[],i:[],ti:[],ic:[]}
d_[x[9]]={}
var m9=function(e,s,r,gg){
var z=gz$gwx1_10()
var x7M=_mz(z,'mescroll-uni',['bind:__l',0,'bind:down',1,'bind:init',1,'bind:up',2,'class',3,'data-event-opts',4,'data-ref',5,'down',6,'height',7,'up',8,'vueId',9,'vueSlots',10],[],e,s,gg)
var o8M=_n('view')
_rz(z,o8M,'class',12,e,s,gg)
var f9M=_mz(z,'team-tabs',['bind:__l',13,'bind:change',1,'class',2,'data-event-opts',3,'slider',4,'vueId',5],[],e,s,gg)
_(o8M,f9M)
var c0M=_n('view')
_rz(z,c0M,'class',19,e,s,gg)
var hAN=_v()
_(c0M,hAN)
if(_oz(z,20,e,s,gg)){hAN.wxVkey=1
var oBN=_n('view')
_rz(z,oBN,'class',21,e,s,gg)
var cCN=_n('view')
_rz(z,cCN,'class',22,e,s,gg)
var oDN=_v()
_(cCN,oDN)
if(_oz(z,23,e,s,gg)){oDN.wxVkey=1
}
var lEN=_v()
_(cCN,lEN)
if(_oz(z,24,e,s,gg)){lEN.wxVkey=1
}
var aFN=_v()
_(cCN,aFN)
if(_oz(z,25,e,s,gg)){aFN.wxVkey=1
}
oDN.wxXCkey=1
lEN.wxXCkey=1
aFN.wxXCkey=1
_(oBN,cCN)
var tGN=_v()
_(oBN,tGN)
var eHN=function(oJN,bIN,xKN,gg){
var fMN=_mz(z,'view',['class',30,'style',1],[],oJN,bIN,gg)
var cNN=_v()
_(fMN,cNN)
if(_oz(z,32,oJN,bIN,gg)){cNN.wxVkey=1
}
var hON=_v()
_(fMN,hON)
if(_oz(z,33,oJN,bIN,gg)){hON.wxVkey=1
}
var oPN=_v()
_(fMN,oPN)
if(_oz(z,34,oJN,bIN,gg)){oPN.wxVkey=1
}
cNN.wxXCkey=1
hON.wxXCkey=1
oPN.wxXCkey=1
_(xKN,fMN)
return xKN
}
tGN.wxXCkey=2
_2z(z,28,eHN,e,s,gg,tGN,'item','index','index')
_(hAN,oBN)
}
else{hAN.wxVkey=2
}
hAN.wxXCkey=1
_(o8M,c0M)
_(x7M,o8M)
_(r,x7M)
return r
}
e_[x[9]]={f:m9,j:[],i:[],ti:[],ic:[]}
d_[x[10]]={}
var m10=function(e,s,r,gg){
var z=gz$gwx1_11()
var oRN=_mz(z,'mescroll-uni',['bind:__l',0,'class',1,'data-ref',1,'down',2,'height',3,'up',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var lSN=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var eVN=_mz(z,'team-tabs',['bind:__l',10,'bind:change',1,'class',2,'data-event-opts',3,'slider',4,'vueId',5],[],e,s,gg)
_(lSN,eVN)
var bWN=_mz(z,'round-swiper',['bind:__l',16,'bind:roundNum',1,'class',2,'data-custom-hidden',3,'data-event-opts',4,'roundList',5,'roundSwiperIndex',6,'types',7,'vueId',8],[],e,s,gg)
_(lSN,bWN)
var aTN=_v()
_(lSN,aTN)
if(_oz(z,25,e,s,gg)){aTN.wxVkey=1
var oXN=_mz(z,'view',['class',26,'style',1],[],e,s,gg)
var xYN=_v()
_(oXN,xYN)
if(_oz(z,28,e,s,gg)){xYN.wxVkey=1
}
var oZN=_mz(z,'round-number',['bind:__l',29,'class',1,'data-custom-hidden',2,'isno',3,'keys',4,'match',5,'roundList',6,'roundNum',7,'roundObj',8,'source',9,'system_type',10,'types',11,'vueId',12],[],e,s,gg)
_(oXN,oZN)
var f1N=_mz(z,'round-form',['bind:__l',42,'bind:loadmore',1,'class',2,'data-custom-hidden',3,'data-event-opts',4,'data-ref',5,'form',6,'roundList',7,'source',8,'style',9,'system_type',10,'vueId',11],[],e,s,gg)
_(oXN,f1N)
xYN.wxXCkey=1
_(aTN,oXN)
}
var tUN=_v()
_(lSN,tUN)
if(_oz(z,54,e,s,gg)){tUN.wxVkey=1
}
aTN.wxXCkey=1
aTN.wxXCkey=3
tUN.wxXCkey=1
_(oRN,lSN)
_(r,oRN)
return r
}
e_[x[10]]={f:m10,j:[],i:[],ti:[],ic:[]}
d_[x[11]]={}
var m11=function(e,s,r,gg){
var z=gz$gwx1_12()
var h3N=_mz(z,'u--form',['bind:__l',0,'class',1,'data-ref',1,'errorType',2,'model',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var o4N=_v()
_(h3N,o4N)
var c5N=function(l7N,o6N,a8N,gg){
var e0N=_mz(z,'u-form-item',['bind:__l',11,'class',1,'label',2,'labelStyle',3,'labelWidth',4,'prop',5,'required',6,'vueId',7,'vueSlots',8],[],l7N,o6N,gg)
var bAO=_v()
_(e0N,bAO)
if(_oz(z,20,l7N,o6N,gg)){bAO.wxVkey=1
var aLO=_mz(z,'u--input',['bind:__l',21,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'placeholder',6,'value',7,'vueId',8],[],l7N,o6N,gg)
_(bAO,aLO)
}
var oBO=_v()
_(e0N,oBO)
if(_oz(z,30,l7N,o6N,gg)){oBO.wxVkey=1
var tMO=_mz(z,'u--input',['bind:__l',31,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'placeholder',6,'value',7,'vueId',8],[],l7N,o6N,gg)
_(oBO,tMO)
}
var xCO=_v()
_(e0N,xCO)
if(_oz(z,40,l7N,o6N,gg)){xCO.wxVkey=1
var eNO=_mz(z,'u--input',['bind:__l',41,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'placeholder',6,'value',7,'vueId',8],[],l7N,o6N,gg)
_(xCO,eNO)
}
var oDO=_v()
_(e0N,oDO)
if(_oz(z,50,l7N,o6N,gg)){oDO.wxVkey=1
var bOO=_mz(z,'u--input',['bind:__l',51,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'placeholder',6,'value',7,'vueId',8],[],l7N,o6N,gg)
_(oDO,bOO)
}
var fEO=_v()
_(e0N,fEO)
if(_oz(z,60,l7N,o6N,gg)){fEO.wxVkey=1
var oPO=_mz(z,'u--input',['bind:__l',61,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'placeholder',6,'value',7,'vueId',8],[],l7N,o6N,gg)
_(fEO,oPO)
}
var cFO=_v()
_(e0N,cFO)
if(_oz(z,70,l7N,o6N,gg)){cFO.wxVkey=1
var xQO=_mz(z,'u--input',['bind:__l',71,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'maxlength',6,'minlength',7,'placeholder',8,'type',9,'value',10,'vueId',11],[],l7N,o6N,gg)
_(cFO,xQO)
}
var hGO=_v()
_(e0N,hGO)
if(_oz(z,83,l7N,o6N,gg)){hGO.wxVkey=1
var oRO=_mz(z,'u--input',['bind:__l',84,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'maxlength',6,'minlength',7,'placeholder',8,'type',9,'value',10,'vueId',11],[],l7N,o6N,gg)
_(hGO,oRO)
}
var oHO=_v()
_(e0N,oHO)
if(_oz(z,96,l7N,o6N,gg)){oHO.wxVkey=1
var fSO=_mz(z,'u--input',['bind:__l',97,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'maxlength',6,'minlength',7,'placeholder',8,'type',9,'value',10,'vueId',11],[],l7N,o6N,gg)
_(oHO,fSO)
}
var cIO=_v()
_(e0N,cIO)
if(_oz(z,109,l7N,o6N,gg)){cIO.wxVkey=1
}
var oJO=_v()
_(e0N,oJO)
if(_oz(z,110,l7N,o6N,gg)){oJO.wxVkey=1
var cTO=_mz(z,'u-radio-group',['activeColor',111,'bind:__l',1,'bind:input',2,'class',3,'data-event-opts',4,'value',5,'vueId',6,'vueSlots',7],[],l7N,o6N,gg)
var hUO=_mz(z,'u-radio',['bind:__l',119,'class',1,'label',2,'labelSize',3,'name',4,'size',5,'vueId',6],[],l7N,o6N,gg)
_(cTO,hUO)
var oVO=_mz(z,'u-radio',['bind:__l',126,'class',1,'label',2,'labelSize',3,'name',4,'size',5,'vueId',6],[],l7N,o6N,gg)
_(cTO,oVO)
_(oJO,cTO)
}
var lKO=_v()
_(e0N,lKO)
if(_oz(z,133,l7N,o6N,gg)){lKO.wxVkey=1
var cWO=_mz(z,'u-upload',['bind:__l',134,'bind:afterRead',1,'bind:delete',2,'class',3,'data-event-opts',4,'fileList',5,'maxCount',6,'multiple',7,'name',8,'vueId',9],[],l7N,o6N,gg)
_(lKO,cWO)
}
bAO.wxXCkey=1
bAO.wxXCkey=3
oBO.wxXCkey=1
oBO.wxXCkey=3
xCO.wxXCkey=1
xCO.wxXCkey=3
oDO.wxXCkey=1
oDO.wxXCkey=3
fEO.wxXCkey=1
fEO.wxXCkey=3
cFO.wxXCkey=1
cFO.wxXCkey=3
hGO.wxXCkey=1
hGO.wxXCkey=3
oHO.wxXCkey=1
oHO.wxXCkey=3
cIO.wxXCkey=1
oJO.wxXCkey=1
oJO.wxXCkey=3
lKO.wxXCkey=1
lKO.wxXCkey=3
_(a8N,e0N)
return a8N
}
o4N.wxXCkey=4
_2z(z,9,c5N,e,s,gg,o4N,'item','index','index')
_(r,h3N)
return r
}
e_[x[11]]={f:m11,j:[],i:[],ti:[],ic:[]}
d_[x[12]]={}
var m12=function(e,s,r,gg){
var z=gz$gwx1_13()
return r
}
e_[x[12]]={f:m12,j:[],i:[],ti:[],ic:[]}
d_[x[13]]={}
var m13=function(e,s,r,gg){
var z=gz$gwx1_14()
return r
}
e_[x[13]]={f:m13,j:[],i:[],ti:[],ic:[]}
d_[x[14]]={}
var m14=function(e,s,r,gg){
var z=gz$gwx1_15()
return r
}
e_[x[14]]={f:m14,j:[],i:[],ti:[],ic:[]}
d_[x[15]]={}
var m15=function(e,s,r,gg){
var z=gz$gwx1_16()
var e2O=_mz(z,'mescroll-uni',['bind:__l',0,'class',1,'down',1,'height',2,'up',3,'vueId',4,'vueSlots',5],[],e,s,gg)
var b3O=_n('view')
_rz(z,b3O,'class',7,e,s,gg)
var x5O=_n('view')
_rz(z,x5O,'class',8,e,s,gg)
var c8O=_mz(z,'view',['bindtap',9,'class',1,'data-event-opts',2],[],e,s,gg)
var h9O=_mz(z,'u--input',['bind:__l',12,'bind:change',1,'bind:input',2,'border',3,'class',4,'customStyle',5,'data-event-opts',6,'disabled',7,'disabledColor',8,'placeholder',9,'value',10,'vueId',11],[],e,s,gg)
_(c8O,h9O)
_(x5O,c8O)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,24,e,s,gg)){o6O.wxVkey=1
}
var f7O=_v()
_(x5O,f7O)
if(_oz(z,25,e,s,gg)){f7O.wxVkey=1
}
o6O.wxXCkey=1
f7O.wxXCkey=1
_(b3O,x5O)
var o0O=_v()
_(b3O,o0O)
var cAP=function(lCP,oBP,aDP,gg){
var eFP=_v()
_(aDP,eFP)
var bGP=function(xIP,oHP,oJP,gg){
var cLP=_mz(z,'view',['bindtap',34,'class',1,'data-event-opts',2,'style',3],[],xIP,oHP,gg)
var hMP=_v()
_(cLP,hMP)
if(_oz(z,38,xIP,oHP,gg)){hMP.wxVkey=1
var oNP=_n('view')
_rz(z,oNP,'class',39,xIP,oHP,gg)
var cOP=_v()
_(oNP,cOP)
if(_oz(z,40,xIP,oHP,gg)){cOP.wxVkey=1
}
var oPP=_mz(z,'view',['class',41,'style',1],[],xIP,oHP,gg)
var lQP=_n('view')
_rz(z,lQP,'class',43,xIP,oHP,gg)
var aRP=_v()
_(lQP,aRP)
if(_oz(z,44,xIP,oHP,gg)){aRP.wxVkey=1
var tSP=_n('view')
_rz(z,tSP,'class',45,xIP,oHP,gg)
var bUP=_mz(z,'view',['bindtap',46,'class',1,'data-event-opts',2],[],xIP,oHP,gg)
var oVP=_v()
_(bUP,oVP)
if(_oz(z,49,xIP,oHP,gg)){oVP.wxVkey=1
}
oVP.wxXCkey=1
_(tSP,bUP)
var eTP=_v()
_(tSP,eTP)
if(_oz(z,50,xIP,oHP,gg)){eTP.wxVkey=1
}
eTP.wxXCkey=1
_(aRP,tSP)
}
else{aRP.wxVkey=2
}
aRP.wxXCkey=1
_(oPP,lQP)
var xWP=_n('view')
_rz(z,xWP,'class',51,xIP,oHP,gg)
var oXP=_v()
_(xWP,oXP)
var fYP=function(h1P,cZP,o2P,gg){
var o4P=_v()
_(o2P,o4P)
if(_oz(z,56,h1P,cZP,gg)){o4P.wxVkey=1
var l5P=_v()
_(o4P,l5P)
if(_oz(z,57,h1P,cZP,gg)){l5P.wxVkey=1
}
l5P.wxXCkey=1
}
o4P.wxXCkey=1
return o2P
}
oXP.wxXCkey=2
_2z(z,54,fYP,xIP,oHP,gg,oXP,'score','index','index')
var a6P=_v()
_(xWP,a6P)
var t7P=function(b9P,e8P,o0P,gg){
var oBQ=_v()
_(o0P,oBQ)
if(_oz(z,62,b9P,e8P,gg)){oBQ.wxVkey=1
var fCQ=_v()
_(oBQ,fCQ)
if(_oz(z,63,b9P,e8P,gg)){fCQ.wxVkey=1
}
fCQ.wxXCkey=1
}
oBQ.wxXCkey=1
return o0P
}
a6P.wxXCkey=2
_2z(z,60,t7P,xIP,oHP,gg,a6P,'score','index','index')
_(oPP,xWP)
var cDQ=_n('view')
_rz(z,cDQ,'class',64,xIP,oHP,gg)
var hEQ=_v()
_(cDQ,hEQ)
if(_oz(z,65,xIP,oHP,gg)){hEQ.wxVkey=1
var oFQ=_mz(z,'view',['class',66,'style',1],[],xIP,oHP,gg)
var oHQ=_mz(z,'view',['bindtap',68,'class',1,'data-event-opts',2],[],xIP,oHP,gg)
var lIQ=_v()
_(oHQ,lIQ)
if(_oz(z,71,xIP,oHP,gg)){lIQ.wxVkey=1
}
lIQ.wxXCkey=1
_(oFQ,oHQ)
var cGQ=_v()
_(oFQ,cGQ)
if(_oz(z,72,xIP,oHP,gg)){cGQ.wxVkey=1
}
cGQ.wxXCkey=1
_(hEQ,oFQ)
}
else{hEQ.wxVkey=2
}
hEQ.wxXCkey=1
_(oPP,cDQ)
_(oNP,oPP)
cOP.wxXCkey=1
_(hMP,oNP)
}
hMP.wxXCkey=1
_(oJP,cLP)
return oJP
}
eFP.wxXCkey=2
_2z(z,32,bGP,lCP,oBP,gg,eFP,'itemdule','itemduleindex','itemduleindex')
return aDP
}
o0O.wxXCkey=2
_2z(z,28,cAP,e,s,gg,o0O,'item','index','index')
var o4O=_v()
_(b3O,o4O)
if(_oz(z,73,e,s,gg)){o4O.wxVkey=1
}
var aJQ=_mz(z,'u-popup',['bind:__l',74,'bind:close',1,'class',2,'data-event-opts',3,'mode',4,'show',5,'vueId',6,'vueSlots',7],[],e,s,gg)
_(b3O,aJQ)
var tKQ=_mz(z,'u-popup',['bind:__l',82,'bind:close',1,'class',2,'closeOnClickOverlay',3,'closeable',4,'data-event-opts',5,'mode',6,'show',7,'vueId',8,'vueSlots',9],[],e,s,gg)
var eLQ=_mz(z,'view',['bindtap',92,'class',1,'data-event-opts',2],[],e,s,gg)
var bMQ=_v()
_(eLQ,bMQ)
var oNQ=function(oPQ,xOQ,fQQ,gg){
var hSQ=_n('view')
_rz(z,hSQ,'class',99,oPQ,xOQ,gg)
var oTQ=_v()
_(hSQ,oTQ)
if(_oz(z,100,oPQ,xOQ,gg)){oTQ.wxVkey=1
}
var cUQ=_v()
_(hSQ,cUQ)
if(_oz(z,101,oPQ,xOQ,gg)){cUQ.wxVkey=1
var lWQ=_mz(z,'view',['catchtap',102,'class',1,'data-event-opts',2,'style',3],[],oPQ,xOQ,gg)
var aXQ=_v()
_(lWQ,aXQ)
if(_oz(z,106,oPQ,xOQ,gg)){aXQ.wxVkey=1
}
aXQ.wxXCkey=1
_(cUQ,lWQ)
}
var oVQ=_v()
_(hSQ,oVQ)
if(_oz(z,107,oPQ,xOQ,gg)){oVQ.wxVkey=1
}
oTQ.wxXCkey=1
cUQ.wxXCkey=1
oVQ.wxXCkey=1
_(fQQ,hSQ)
return fQQ
}
bMQ.wxXCkey=2
_2z(z,97,oNQ,e,s,gg,bMQ,'team','team_index','team_index')
_(tKQ,eLQ)
_(b3O,tKQ)
var tYQ=_mz(z,'u-picker',['bind:__l',108,'bind:cancel',1,'bind:close',2,'bind:confirm',3,'class',4,'closeOnClickOverlay',5,'columns',6,'data-event-opts',7,'immediateChange',8,'show',9,'visibleItemCount',10,'vueId',11],[],e,s,gg)
_(b3O,tYQ)
o4O.wxXCkey=1
_(e2O,b3O)
_(r,e2O)
return r
}
e_[x[15]]={f:m15,j:[],i:[],ti:[],ic:[]}
d_[x[16]]={}
var m16=function(e,s,r,gg){
var z=gz$gwx1_17()
var b1Q=_n('view')
_rz(z,b1Q,'class',0,e,s,gg)
var x3Q=_n('view')
_rz(z,x3Q,'class',1,e,s,gg)
var o4Q=_mz(z,'navbar',['bind:__l',2,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(x3Q,o4Q)
var f5Q=_mz(z,'u-tabs',['activeStyle',6,'bind:__l',1,'bind:click',2,'class',3,'current',4,'data-event-opts',5,'inactiveStyle',6,'lineBottom',7,'lineColor',8,'lineHeight',9,'lineWidth',10,'list',11,'vueId',12],[],e,s,gg)
_(x3Q,f5Q)
_(b1Q,x3Q)
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,19,e,s,gg)){o2Q.wxVkey=1
var c6Q=_n('view')
_rz(z,c6Q,'class',20,e,s,gg)
var h7Q=_v()
_(c6Q,h7Q)
if(_oz(z,21,e,s,gg)){h7Q.wxVkey=1
var aBR=_mz(z,'warwatch',['bind:__l',22,'class',1,'comId',2,'data-ref',3,'statusId',4,'vueId',5],[],e,s,gg)
_(h7Q,aBR)
}
var o8Q=_v()
_(c6Q,o8Q)
if(_oz(z,28,e,s,gg)){o8Q.wxVkey=1
var tCR=_mz(z,'sign-form',['bind:__l',29,'class',1,'com_id',2,'source',3,'vueId',4],[],e,s,gg)
_(o8Q,tCR)
}
var c9Q=_v()
_(c6Q,c9Q)
if(_oz(z,34,e,s,gg)){c9Q.wxVkey=1
var eDR=_mz(z,'over',['bind:__l',35,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(c9Q,eDR)
}
var o0Q=_v()
_(c6Q,o0Q)
if(_oz(z,39,e,s,gg)){o0Q.wxVkey=1
var bER=_mz(z,'notstart',['bind:__l',40,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(o0Q,bER)
}
var lAR=_v()
_(c6Q,lAR)
if(_oz(z,44,e,s,gg)){lAR.wxVkey=1
var oFR=_mz(z,'notice',['bind:__l',45,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(lAR,oFR)
}
h7Q.wxXCkey=1
h7Q.wxXCkey=3
o8Q.wxXCkey=1
o8Q.wxXCkey=3
c9Q.wxXCkey=1
c9Q.wxXCkey=3
o0Q.wxXCkey=1
o0Q.wxXCkey=3
lAR.wxXCkey=1
lAR.wxXCkey=3
_(o2Q,c6Q)
}
else{o2Q.wxVkey=2
var xGR=_n('view')
_rz(z,xGR,'class',49,e,s,gg)
var oHR=_v()
_(xGR,oHR)
if(_oz(z,50,e,s,gg)){oHR.wxVkey=1
var cMR=_mz(z,'notice',['bind:__l',51,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(oHR,cMR)
}
var fIR=_v()
_(xGR,fIR)
if(_oz(z,55,e,s,gg)){fIR.wxVkey=1
var oNR=_mz(z,'warwatch',['bind:__l',56,'class',1,'comId',2,'data-ref',3,'statusId',4,'vueId',5],[],e,s,gg)
_(fIR,oNR)
}
var cJR=_v()
_(xGR,cJR)
if(_oz(z,62,e,s,gg)){cJR.wxVkey=1
var lOR=_mz(z,'sign-form',['bind:__l',63,'class',1,'com_id',2,'pageName',3,'vueId',4],[],e,s,gg)
_(cJR,lOR)
}
var hKR=_v()
_(xGR,hKR)
if(_oz(z,68,e,s,gg)){hKR.wxVkey=1
var aPR=_mz(z,'over',['bind:__l',69,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(hKR,aPR)
}
var oLR=_v()
_(xGR,oLR)
if(_oz(z,73,e,s,gg)){oLR.wxVkey=1
var tQR=_mz(z,'notstart',['bind:__l',74,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(oLR,tQR)
}
oHR.wxXCkey=1
oHR.wxXCkey=3
fIR.wxXCkey=1
fIR.wxXCkey=3
cJR.wxXCkey=1
cJR.wxXCkey=3
hKR.wxXCkey=1
hKR.wxXCkey=3
oLR.wxXCkey=1
oLR.wxXCkey=3
_(o2Q,xGR)
}
var eRR=_mz(z,'u-popup',['bind:__l',78,'bind:close',1,'class',2,'customStyle',3,'data-event-opts',4,'mode',5,'round',6,'show',7,'vueId',8,'vueSlots',9],[],e,s,gg)
var bSR=_v()
_(eRR,bSR)
if(_oz(z,88,e,s,gg)){bSR.wxVkey=1
}
var oTR=_v()
_(eRR,oTR)
if(_oz(z,89,e,s,gg)){oTR.wxVkey=1
}
var xUR=_v()
_(eRR,xUR)
if(_oz(z,90,e,s,gg)){xUR.wxVkey=1
var oVR=_mz(z,'view',['bindtap',91,'class',1,'data-event-opts',2],[],e,s,gg)
var fWR=_v()
_(oVR,fWR)
if(_oz(z,94,e,s,gg)){fWR.wxVkey=1
}
fWR.wxXCkey=1
_(xUR,oVR)
}
bSR.wxXCkey=1
oTR.wxXCkey=1
xUR.wxXCkey=1
_(b1Q,eRR)
o2Q.wxXCkey=1
o2Q.wxXCkey=3
o2Q.wxXCkey=3
_(r,b1Q)
return r
}
e_[x[16]]={f:m16,j:[],i:[],ti:[],ic:[]}
d_[x[17]]={}
var m17=function(e,s,r,gg){
var z=gz$gwx1_18()
var hYR=_v()
_(r,hYR)
if(_oz(z,0,e,s,gg)){hYR.wxVkey=1
var oZR=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var c1R=_mz(z,'u-swiper',['bind:__l',3,'class',1,'height',2,'keyName',3,'list',4,'vueId',5,'width',6],[],e,s,gg)
_(oZR,c1R)
var o2R=_mz(z,'navbar',['bind:__l',10,'class',1,'share',2,'title',3,'vueId',4],[],e,s,gg)
_(oZR,o2R)
var l3R=_n('view')
_rz(z,l3R,'class',15,e,s,gg)
var b7R=_mz(z,'u-tabs',['activeStyle',16,'bind:__l',1,'bind:click',2,'class',3,'current',4,'data-event-opts',5,'inactiveStyle',6,'lineBottom',7,'lineColor',8,'lineHeight',9,'lineWidth',10,'list',11,'vueId',12],[],e,s,gg)
_(l3R,b7R)
var a4R=_v()
_(l3R,a4R)
if(_oz(z,29,e,s,gg)){a4R.wxVkey=1
}
var t5R=_v()
_(l3R,t5R)
if(_oz(z,30,e,s,gg)){t5R.wxVkey=1
var o8R=_v()
_(t5R,o8R)
var x9R=function(fAS,o0R,cBS,gg){
var oDS=_mz(z,'view',['class',35,'style',1],[],fAS,o0R,gg)
var cES=_v()
_(oDS,cES)
if(_oz(z,37,fAS,o0R,gg)){cES.wxVkey=1
}
var oFS=_n('view')
_rz(z,oFS,'class',38,fAS,o0R,gg)
var lGS=_mz(z,'view',['class',39,'style',1],[],fAS,o0R,gg)
var aHS=_v()
_(lGS,aHS)
if(_oz(z,41,fAS,o0R,gg)){aHS.wxVkey=1
}
var tIS=_v()
_(lGS,tIS)
if(_oz(z,42,fAS,o0R,gg)){tIS.wxVkey=1
}
aHS.wxXCkey=1
tIS.wxXCkey=1
_(oFS,lGS)
var eJS=_mz(z,'u-button',['bind:__l',43,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'disabled',5,'hairline',6,'shape',7,'size',8,'text',9,'type',10,'vueId',11],[],fAS,o0R,gg)
_(oFS,eJS)
_(oDS,oFS)
cES.wxXCkey=1
_(cBS,oDS)
return cBS
}
o8R.wxXCkey=4
_2z(z,33,x9R,e,s,gg,o8R,'item','index','index')
}
var e6R=_v()
_(l3R,e6R)
if(_oz(z,55,e,s,gg)){e6R.wxVkey=1
var bKS=_mz(z,'u-parse',['bind:__l',56,'bind:linkTap',1,'class',2,'content',3,'copyLink',4,'data-event-opts',5,'vueId',6],[],e,s,gg)
_(e6R,bKS)
}
a4R.wxXCkey=1
t5R.wxXCkey=1
t5R.wxXCkey=3
e6R.wxXCkey=1
e6R.wxXCkey=3
_(oZR,l3R)
var oLS=_mz(z,'u-popup',['bind:__l',63,'bind:close',1,'class',2,'customStyle',3,'data-event-opts',4,'isMaskClick',5,'maskClick',6,'mode',7,'show',8,'vueId',9,'vueSlots',10],[],e,s,gg)
var xMS=_v()
_(oLS,xMS)
if(_oz(z,74,e,s,gg)){xMS.wxVkey=1
}
var oNS=_v()
_(oLS,oNS)
if(_oz(z,75,e,s,gg)){oNS.wxVkey=1
}
var fOS=_v()
_(oLS,fOS)
if(_oz(z,76,e,s,gg)){fOS.wxVkey=1
var hQS=_mz(z,'view',['catchtap',77,'class',1,'data-event-opts',2],[],e,s,gg)
var oRS=_v()
_(hQS,oRS)
if(_oz(z,80,e,s,gg)){oRS.wxVkey=1
}
oRS.wxXCkey=1
_(fOS,hQS)
}
var cPS=_v()
_(oLS,cPS)
if(_oz(z,81,e,s,gg)){cPS.wxVkey=1
}
xMS.wxXCkey=1
oNS.wxXCkey=1
fOS.wxXCkey=1
cPS.wxXCkey=1
_(oZR,oLS)
_(hYR,oZR)
}
hYR.wxXCkey=1
hYR.wxXCkey=3
return r
}
e_[x[17]]={f:m17,j:[],i:[],ti:[],ic:[]}
d_[x[18]]={}
var m18=function(e,s,r,gg){
var z=gz$gwx1_19()
var oTS=_mz(z,'u-navbar',['bind:__l',0,'class',1,'vueId',1,'vueSlots',2],[],e,s,gg)
var lUS=_mz(z,'view',['class',4,'slot',1],[],e,s,gg)
var aVS=_mz(z,'view',['bindtap',6,'class',1,'data-event-opts',2],[],e,s,gg)
var tWS=_mz(z,'u-icon',['bind:__l',9,'class',1,'color',2,'name',3,'size',4,'vueId',5,'weight',6],[],e,s,gg)
_(aVS,tWS)
_(lUS,aVS)
_(oTS,lUS)
_(r,oTS)
return r
}
e_[x[18]]={f:m18,j:[],i:[],ti:[],ic:[]}
d_[x[19]]={}
var m19=function(e,s,r,gg){
var z=gz$gwx1_20()
var bYS=_n('view')
_rz(z,bYS,'class',0,e,s,gg)
var f3S=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(bYS,f3S)
var c4S=_mz(z,'match-battle',['bind:__l',5,'class',1,'match',2,'not_shadow',3,'vueId',4],[],e,s,gg)
_(bYS,c4S)
var oZS=_v()
_(bYS,oZS)
if(_oz(z,10,e,s,gg)){oZS.wxVkey=1
var h5S=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var o6S=_v()
_(h5S,o6S)
if(_oz(z,13,e,s,gg)){o6S.wxVkey=1
}
var c7S=_v()
_(h5S,c7S)
if(_oz(z,14,e,s,gg)){c7S.wxVkey=1
}
o6S.wxXCkey=1
c7S.wxXCkey=1
_(oZS,h5S)
}
var x1S=_v()
_(bYS,x1S)
if(_oz(z,15,e,s,gg)){x1S.wxVkey=1
var o8S=_mz(z,'view',['class',16,'style',1],[],e,s,gg)
var l9S=_v()
_(o8S,l9S)
if(_oz(z,18,e,s,gg)){l9S.wxVkey=1
var a0S=_v()
_(l9S,a0S)
var tAT=function(bCT,eBT,oDT,gg){
var oFT=_mz(z,'view',['class',23,'style',1],[],bCT,eBT,gg)
var fGT=_v()
_(oFT,fGT)
if(_oz(z,25,bCT,eBT,gg)){fGT.wxVkey=1
}
var cHT=_v()
_(oFT,cHT)
if(_oz(z,26,bCT,eBT,gg)){cHT.wxVkey=1
}
fGT.wxXCkey=1
cHT.wxXCkey=1
_(oDT,oFT)
return oDT
}
a0S.wxXCkey=2
_2z(z,21,tAT,e,s,gg,a0S,'match','index','index')
}
else{l9S.wxVkey=2
}
l9S.wxXCkey=1
_(x1S,o8S)
}
var o2S=_v()
_(bYS,o2S)
if(_oz(z,27,e,s,gg)){o2S.wxVkey=1
var hIT=_n('view')
_rz(z,hIT,'class',28,e,s,gg)
var oJT=_v()
_(hIT,oJT)
if(_oz(z,29,e,s,gg)){oJT.wxVkey=1
}
var cKT=_v()
_(hIT,cKT)
if(_oz(z,30,e,s,gg)){cKT.wxVkey=1
}
oJT.wxXCkey=1
cKT.wxXCkey=1
_(o2S,hIT)
}
var oLT=_mz(z,'u-picker',['bind:__l',31,'bind:cancel',1,'bind:close',2,'bind:confirm',3,'class',4,'closeOnClickOverlay',5,'columns',6,'data-event-opts',7,'immediateChange',8,'show',9,'visibleItemCount',10,'vueId',11],[],e,s,gg)
_(bYS,oLT)
var lMT=_mz(z,'u-picker',['bind:__l',43,'bind:cancel',1,'bind:close',2,'bind:confirm',3,'class',4,'closeOnClickOverlay',5,'columns',6,'data-event-opts',7,'immediateChange',8,'show',9,'visibleItemCount',10,'vueId',11],[],e,s,gg)
_(bYS,lMT)
oZS.wxXCkey=1
x1S.wxXCkey=1
o2S.wxXCkey=1
_(r,bYS)
return r
}
e_[x[19]]={f:m19,j:[],i:[],ti:[],ic:[]}
d_[x[20]]={}
var m20=function(e,s,r,gg){
var z=gz$gwx1_21()
return r
}
e_[x[20]]={f:m20,j:[],i:[],ti:[],ic:[]}
d_[x[21]]={}
var m21=function(e,s,r,gg){
var z=gz$gwx1_22()
var ePT=_n('view')
_rz(z,ePT,'class',0,e,s,gg)
var bQT=_mz(z,'u-navbar',['bgColor',1,'bind:__l',1,'class',2,'fixed',3,'placeholder',4,'safeAreaInsetTop',5,'title',6,'vueId',7,'vueSlots',8],[],e,s,gg)
var oRT=_mz(z,'view',['class',10,'slot',1],[],e,s,gg)
var xST=_mz(z,'view',['bindtap',12,'class',1,'data-event-opts',2],[],e,s,gg)
var oTT=_mz(z,'u-icon',['bind:__l',15,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],e,s,gg)
_(xST,oTT)
_(oRT,xST)
_(bQT,oRT)
_(ePT,bQT)
var fUT=_n('view')
_rz(z,fUT,'class',21,e,s,gg)
var hWT=_mz(z,'u--form',['bind:__l',22,'class',1,'data-ref',2,'errorType',3,'labelPosition',4,'labelWidth',5,'model',6,'rules',7,'vueId',8,'vueSlots',9],[],e,s,gg)
var oXT=_mz(z,'u-form-item',['bind:__l',32,'borderBottom',1,'class',2,'label',3,'prop',4,'required',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var cYT=_mz(z,'u--input',['bind:__l',40,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'disabledColor',5,'inputAlign',6,'placeholder',7,'value',8,'vueId',9],[],e,s,gg)
_(oXT,cYT)
_(hWT,oXT)
var oZT=_mz(z,'u-form-item',['bind:__l',50,'borderBottom',1,'class',2,'label',3,'prop',4,'required',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var l1T=_mz(z,'u--input',['bind:__l',58,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'placeholder',6,'value',7,'vueId',8],[],e,s,gg)
_(oZT,l1T)
_(hWT,oZT)
var a2T=_mz(z,'u-form-item',['bind:__l',67,'borderBottom',1,'class',2,'label',3,'prop',4,'required',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var t3T=_mz(z,'u--input',['bind:__l',75,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'placeholder',6,'value',7,'vueId',8],[],e,s,gg)
_(a2T,t3T)
_(hWT,a2T)
var e4T=_mz(z,'u-form-item',['bind:__l',84,'borderBottom',1,'class',2,'label',3,'prop',4,'required',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var b5T=_mz(z,'u--input',['bind:__l',92,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'inputAlign',5,'placeholder',6,'value',7,'vueId',8],[],e,s,gg)
_(e4T,b5T)
_(hWT,e4T)
var o6T=_mz(z,'u-form-item',['bind:__l',101,'borderBottom',1,'class',2,'label',3,'prop',4,'required',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var x7T=_mz(z,'u--textarea',['bind:__l',109,'bind:input',1,'border',2,'class',3,'data-event-opts',4,'height',5,'inputAlign',6,'placeholder',7,'value',8,'vueId',9],[],e,s,gg)
_(o6T,x7T)
_(hWT,o6T)
var o8T=_mz(z,'u-form-item',['bind:__l',119,'borderBottom',1,'class',2,'label',3,'prop',4,'required',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var f9T=_mz(z,'u-upload',['bind:__l',127,'bind:afterRead',1,'bind:delete',2,'class',3,'data-event-opts',4,'fileList',5,'maxCount',6,'previewFullImage',7,'vueId',8],[],e,s,gg)
_(o8T,f9T)
_(hWT,o8T)
var c0T=_mz(z,'u-form-item',['bind:__l',136,'borderBottom',1,'class',2,'label',3,'prop',4,'required',5,'vueId',6,'vueSlots',7],[],e,s,gg)
var hAU=_mz(z,'u-upload',['bind:__l',144,'bind:afterRead',1,'bind:delete',2,'class',3,'data-event-opts',4,'fileList',5,'maxCount',6,'previewFullImage',7,'vueId',8],[],e,s,gg)
_(c0T,hAU)
_(hWT,c0T)
_(fUT,hWT)
var cVT=_v()
_(fUT,cVT)
if(_oz(z,153,e,s,gg)){cVT.wxVkey=1
var oBU=_mz(z,'u--textarea',['id',-1,'name',-1,'autoHeight',154,'bind:__l',1,'bind:input',2,'class',3,'data-event-opts',4,'disabled',5,'maxlength',6,'placeholderStyle',7,'value',8,'vueId',9],[],e,s,gg)
_(cVT,oBU)
}
cVT.wxXCkey=1
cVT.wxXCkey=3
_(ePT,fUT)
var cCU=_n('view')
_rz(z,cCU,'class',164,e,s,gg)
var oDU=_v()
_(cCU,oDU)
if(_oz(z,165,e,s,gg)){oDU.wxVkey=1
}
var lEU=_v()
_(cCU,lEU)
if(_oz(z,166,e,s,gg)){lEU.wxVkey=1
}
var aFU=_v()
_(cCU,aFU)
if(_oz(z,167,e,s,gg)){aFU.wxVkey=1
}
oDU.wxXCkey=1
lEU.wxXCkey=1
aFU.wxXCkey=1
_(ePT,cCU)
_(r,ePT)
return r
}
e_[x[21]]={f:m21,j:[],i:[],ti:[],ic:[]}
d_[x[22]]={}
var m22=function(e,s,r,gg){
var z=gz$gwx1_23()
var eHU=_n('view')
_rz(z,eHU,'class',0,e,s,gg)
var oJU=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(eHU,oJU)
var xKU=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oLU=_v()
_(xKU,oLU)
if(_oz(z,7,e,s,gg)){oLU.wxVkey=1
}
var cNU=_mz(z,'match-battle',['bind:__l',8,'class',1,'matches',2,'vueId',3],[],e,s,gg)
_(xKU,cNU)
var fMU=_v()
_(xKU,fMU)
if(_oz(z,12,e,s,gg)){fMU.wxVkey=1
}
oLU.wxXCkey=1
fMU.wxXCkey=1
_(eHU,xKU)
var bIU=_v()
_(eHU,bIU)
if(_oz(z,13,e,s,gg)){bIU.wxVkey=1
var hOU=_mz(z,'view',['bindtap',14,'class',1,'data-event-opts',2],[],e,s,gg)
var oPU=_mz(z,'van-icon',['bind:__l',17,'class',1,'data-com-type',2,'name',3,'vueId',4],[],e,s,gg)
_(hOU,oPU)
_(bIU,hOU)
}
bIU.wxXCkey=1
bIU.wxXCkey=3
_(r,eHU)
return r
}
e_[x[22]]={f:m22,j:[],i:[],ti:[],ic:[]}
d_[x[23]]={}
var m23=function(e,s,r,gg){
var z=gz$gwx1_24()
var oRU=_n('view')
_rz(z,oRU,'class',0,e,s,gg)
var lSU=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(oRU,lSU)
var aTU=_n('view')
_rz(z,aTU,'class',5,e,s,gg)
var tUU=_n('view')
_rz(z,tUU,'class',6,e,s,gg)
var eVU=_v()
_(tUU,eVU)
if(_oz(z,7,e,s,gg)){eVU.wxVkey=1
}
var bWU=_n('view')
_rz(z,bWU,'class',8,e,s,gg)
var oXU=_v()
_(bWU,oXU)
if(_oz(z,9,e,s,gg)){oXU.wxVkey=1
}
var xYU=_v()
_(bWU,xYU)
if(_oz(z,10,e,s,gg)){xYU.wxVkey=1
}
oXU.wxXCkey=1
xYU.wxXCkey=1
_(tUU,bWU)
var oZU=_n('view')
_rz(z,oZU,'class',11,e,s,gg)
var f1U=_n('view')
_rz(z,f1U,'class',12,e,s,gg)
var c2U=_v()
_(f1U,c2U)
if(_oz(z,13,e,s,gg)){c2U.wxVkey=1
var h3U=_mz(z,'u-icon',['bind:__l',14,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],e,s,gg)
_(c2U,h3U)
}
else{c2U.wxVkey=2
var o4U=_mz(z,'u-icon',['bind:__l',20,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],e,s,gg)
_(c2U,o4U)
}
c2U.wxXCkey=1
c2U.wxXCkey=3
c2U.wxXCkey=3
_(oZU,f1U)
var c5U=_n('view')
_rz(z,c5U,'class',26,e,s,gg)
var o6U=_v()
_(c5U,o6U)
if(_oz(z,27,e,s,gg)){o6U.wxVkey=1
var l7U=_mz(z,'u-icon',['bind:__l',28,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],e,s,gg)
_(o6U,l7U)
}
else{o6U.wxVkey=2
var a8U=_mz(z,'u-icon',['bind:__l',34,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],e,s,gg)
_(o6U,a8U)
}
o6U.wxXCkey=1
o6U.wxXCkey=3
o6U.wxXCkey=3
_(oZU,c5U)
_(tUU,oZU)
eVU.wxXCkey=1
_(aTU,tUU)
var t9U=_n('view')
_rz(z,t9U,'class',40,e,s,gg)
var e0U=_mz(z,'uni-ec-canvas',['bind:__l',41,'canvasId',1,'class',2,'data-ref',3,'ec',4,'forceUseOldCanvas',5,'id',6,'style',7,'vueId',8],[],e,s,gg)
_(t9U,e0U)
var bAV=_n('view')
_rz(z,bAV,'class',50,e,s,gg)
var oBV=_v()
_(bAV,oBV)
if(_oz(z,51,e,s,gg)){oBV.wxVkey=1
var oDV=_v()
_(oBV,oDV)
var fEV=function(hGV,cFV,oHV,gg){
var oJV=_v()
_(oHV,oJV)
if(_oz(z,56,hGV,cFV,gg)){oJV.wxVkey=1
var lKV=_n('view')
_rz(z,lKV,'class',57,hGV,cFV,gg)
var aLV=_v()
_(lKV,aLV)
if(_oz(z,58,hGV,cFV,gg)){aLV.wxVkey=1
var tMV=_mz(z,'u-icon',['bind:__l',59,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],hGV,cFV,gg)
_(aLV,tMV)
}
else{aLV.wxVkey=2
var eNV=_mz(z,'u-icon',['bind:__l',65,'class',1,'color',2,'name',3,'size',4,'vueId',5],[],hGV,cFV,gg)
_(aLV,eNV)
}
aLV.wxXCkey=1
aLV.wxXCkey=3
aLV.wxXCkey=3
_(oJV,lKV)
}
oJV.wxXCkey=1
oJV.wxXCkey=3
return oHV
}
oDV.wxXCkey=4
_2z(z,54,fEV,e,s,gg,oDV,'item','idx','idx')
}
else{oBV.wxVkey=2
var bOV=_mz(z,'u-empty',['bind:__l',71,'class',1,'iconSize',2,'marginTop',3,'mode',4,'text',5,'textSize',6,'vueId',7],[],e,s,gg)
_(oBV,bOV)
}
var xCV=_v()
_(bAV,xCV)
if(_oz(z,79,e,s,gg)){xCV.wxVkey=1
var oPV=_mz(z,'u-loadmore',['bind:__l',80,'class',1,'fontSize',2,'iconSize',3,'status',4,'vueId',5],[],e,s,gg)
_(xCV,oPV)
}
oBV.wxXCkey=1
oBV.wxXCkey=3
oBV.wxXCkey=3
xCV.wxXCkey=1
xCV.wxXCkey=3
_(t9U,bAV)
_(aTU,t9U)
_(oRU,aTU)
var xQV=_mz(z,'u-picker',['bind:__l',86,'bind:cancel',1,'bind:confirm',2,'class',3,'columns',4,'data-event-opts',5,'data-ref',6,'keyName',7,'show',8,'vueId',9],[],e,s,gg)
_(oRU,xQV)
var oRV=_mz(z,'u-picker',['bind:__l',96,'bind:cancel',1,'bind:confirm',2,'class',3,'columns',4,'data-event-opts',5,'data-ref',6,'keyName',7,'show',8,'vueId',9],[],e,s,gg)
_(oRU,oRV)
var fSV=_mz(z,'u-picker',['bind:__l',106,'bind:cancel',1,'bind:confirm',2,'class',3,'columns',4,'data-event-opts',5,'data-ref',6,'keyName',7,'show',8,'vueId',9],[],e,s,gg)
_(oRU,fSV)
var cTV=_mz(z,'u-picker',['bind:__l',116,'bind:cancel',1,'bind:confirm',2,'class',3,'columns',4,'data-event-opts',5,'data-ref',6,'keyName',7,'show',8,'visibleItemCount',9,'vueId',10],[],e,s,gg)
_(oRU,cTV)
var hUV=_mz(z,'u-back-top',['bind:__l',127,'class',1,'customStyle',2,'iconStyle',3,'mode',4,'scrollTop',5,'vueId',6],[],e,s,gg)
_(oRU,hUV)
_(r,oRU)
return r
}
e_[x[23]]={f:m23,j:[],i:[],ti:[],ic:[]}
d_[x[24]]={}
var m24=function(e,s,r,gg){
var z=gz$gwx1_25()
var cWV=_mz(z,'navbar',['bind:__l',0,'class',1,'title',1,'vueId',2],[],e,s,gg)
_(r,cWV)
return r
}
e_[x[24]]={f:m24,j:[],i:[],ti:[],ic:[]}
d_[x[25]]={}
var m25=function(e,s,r,gg){
var z=gz$gwx1_26()
var lYV=_n('view')
_rz(z,lYV,'class',0,e,s,gg)
var aZV=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(lYV,aZV)
var t1V=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var b3V=_v()
_(t1V,b3V)
var o4V=function(o6V,x5V,f7V,gg){
var h9V=_v()
_(f7V,h9V)
if(_oz(z,11,o6V,x5V,gg)){h9V.wxVkey=1
var o0V=_mz(z,'signup-form',['Findex',12,'bind:__l',1,'bind:handleFormChange',2,'class',3,'data-event-opts',4,'form',5,'formLabel',6,'formRef',7,'group',8,'group_type',9,'newForm',10,'vueId',11],[],o6V,x5V,gg)
_(h9V,o0V)
}
h9V.wxXCkey=1
h9V.wxXCkey=3
return f7V
}
b3V.wxXCkey=4
_2z(z,9,o4V,e,s,gg,b3V,'item','index','index')
var e2V=_v()
_(t1V,e2V)
if(_oz(z,24,e,s,gg)){e2V.wxVkey=1
var cAW=_mz(z,'view',['bindtap',25,'class',1,'data-event-opts',2],[],e,s,gg)
var oBW=_mz(z,'u-button',['bind:__l',28,'class',1,'plain',2,'shape',3,'size',4,'text',5,'type',6,'vueId',7],[],e,s,gg)
_(cAW,oBW)
_(e2V,cAW)
}
e2V.wxXCkey=1
e2V.wxXCkey=3
_(lYV,t1V)
var lCW=_mz(z,'u-button',['bind:__l',36,'bind:click',1,'class',2,'color',3,'data-event-opts',4,'disabled',5,'shape',6,'vueId',7,'vueSlots',8],[],e,s,gg)
_(lYV,lCW)
_(r,lYV)
return r
}
e_[x[25]]={f:m25,j:[],i:[],ti:[],ic:[]}
d_[x[26]]={}
var m26=function(e,s,r,gg){
var z=gz$gwx1_27()
var tEW=_n('view')
_rz(z,tEW,'class',0,e,s,gg)
var eFW=_mz(z,'navbar',['bind:__l',1,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(tEW,eFW)
var bGW=_n('view')
_rz(z,bGW,'class',5,e,s,gg)
var xIW=_mz(z,'u-search',['bgColor',6,'bind:__l',1,'bind:input',2,'bind:search',3,'borderColor',4,'class',5,'data-event-opts',6,'height',7,'placeholder',8,'searchIconSize',9,'showAction',10,'value',11,'vueId',12],[],e,s,gg)
_(bGW,xIW)
var oHW=_v()
_(bGW,oHW)
if(_oz(z,19,e,s,gg)){oHW.wxVkey=1
var oJW=_mz(z,'u-list',['bind:__l',20,'bind:scrolltolower',1,'class',2,'data-event-opts',3,'lowerThreshold',4,'vueId',5,'vueSlots',6],[],e,s,gg)
var fKW=_v()
_(oJW,fKW)
var cLW=function(oNW,hMW,cOW,gg){
var lQW=_mz(z,'u-list-item',['bind:__l',31,'class',1,'vueId',2,'vueSlots',3],[],oNW,hMW,gg)
_(cOW,lQW)
return cOW
}
fKW.wxXCkey=4
_2z(z,29,cLW,e,s,gg,fKW,'item','index','index')
_(oHW,oJW)
}
oHW.wxXCkey=1
oHW.wxXCkey=3
_(tEW,bGW)
_(r,tEW)
return r
}
e_[x[26]]={f:m26,j:[],i:[],ti:[],ic:[]}
d_[x[27]]={}
var m27=function(e,s,r,gg){
var z=gz$gwx1_28()
var tSW=_n('view')
_rz(z,tSW,'class',0,e,s,gg)
var bUW=_n('view')
_rz(z,bUW,'class',1,e,s,gg)
var oVW=_mz(z,'navbar',['bind:__l',2,'class',1,'title',2,'vueId',3],[],e,s,gg)
_(bUW,oVW)
var xWW=_mz(z,'u-tabs',['activeStyle',6,'bind:__l',1,'bind:click',2,'class',3,'current',4,'data-event-opts',5,'inactiveStyle',6,'lineBottom',7,'lineColor',8,'lineHeight',9,'lineWidth',10,'list',11,'vueId',12],[],e,s,gg)
_(bUW,xWW)
_(tSW,bUW)
var eTW=_v()
_(tSW,eTW)
if(_oz(z,19,e,s,gg)){eTW.wxVkey=1
var oXW=_n('view')
_rz(z,oXW,'class',20,e,s,gg)
var fYW=_v()
_(oXW,fYW)
if(_oz(z,21,e,s,gg)){fYW.wxVkey=1
var o4W=_mz(z,'notice',['bind:__l',22,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(fYW,o4W)
}
var cZW=_v()
_(oXW,cZW)
if(_oz(z,26,e,s,gg)){cZW.wxVkey=1
var l5W=_mz(z,'sign-form',['bind:__l',27,'class',1,'com_id',2,'data-ref',3,'source',4,'vueId',5],[],e,s,gg)
_(cZW,l5W)
}
var h1W=_v()
_(oXW,h1W)
if(_oz(z,33,e,s,gg)){h1W.wxVkey=1
var a6W=_mz(z,'score',['bind:__l',34,'class',1,'com_id',2,'vueId',3],[],e,s,gg)
_(h1W,a6W)
}
var o2W=_v()
_(oXW,o2W)
if(_oz(z,38,e,s,gg)){o2W.wxVkey=1
var t7W=_mz(z,'over',['bind:__l',39,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(o2W,t7W)
}
var c3W=_v()
_(oXW,c3W)
if(_oz(z,43,e,s,gg)){c3W.wxVkey=1
var e8W=_mz(z,'warwatch',['bind:__l',44,'class',1,'comId',2,'data-ref',3,'statusId',4,'vueId',5],[],e,s,gg)
_(c3W,e8W)
}
fYW.wxXCkey=1
fYW.wxXCkey=3
cZW.wxXCkey=1
cZW.wxXCkey=3
h1W.wxXCkey=1
h1W.wxXCkey=3
o2W.wxXCkey=1
o2W.wxXCkey=3
c3W.wxXCkey=1
c3W.wxXCkey=3
_(eTW,oXW)
}
else{eTW.wxVkey=2
var b9W=_n('view')
_rz(z,b9W,'class',50,e,s,gg)
var o0W=_v()
_(b9W,o0W)
if(_oz(z,51,e,s,gg)){o0W.wxVkey=1
var hEX=_mz(z,'sign-form',['bind:__l',52,'class',1,'com_id',2,'data-ref',3,'source',4,'vueId',5],[],e,s,gg)
_(o0W,hEX)
}
var xAX=_v()
_(b9W,xAX)
if(_oz(z,58,e,s,gg)){xAX.wxVkey=1
var oFX=_mz(z,'score',['bind:__l',59,'class',1,'com_id',2,'vueId',3],[],e,s,gg)
_(xAX,oFX)
}
var oBX=_v()
_(b9W,oBX)
if(_oz(z,63,e,s,gg)){oBX.wxVkey=1
var cGX=_mz(z,'over',['bind:__l',64,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(oBX,cGX)
}
var fCX=_v()
_(b9W,fCX)
if(_oz(z,68,e,s,gg)){fCX.wxVkey=1
var oHX=_mz(z,'warwatch',['bind:__l',69,'class',1,'comId',2,'data-ref',3,'statusId',4,'vueId',5],[],e,s,gg)
_(fCX,oHX)
}
var cDX=_v()
_(b9W,cDX)
if(_oz(z,75,e,s,gg)){cDX.wxVkey=1
var lIX=_mz(z,'notice',['bind:__l',76,'class',1,'comId',2,'vueId',3],[],e,s,gg)
_(cDX,lIX)
}
o0W.wxXCkey=1
o0W.wxXCkey=3
xAX.wxXCkey=1
xAX.wxXCkey=3
oBX.wxXCkey=1
oBX.wxXCkey=3
fCX.wxXCkey=1
fCX.wxXCkey=3
cDX.wxXCkey=1
cDX.wxXCkey=3
_(eTW,b9W)
}
var aJX=_mz(z,'u-popup',['bind:__l',80,'bind:close',1,'class',2,'customStyle',3,'data-event-opts',4,'mode',5,'show',6,'vueId',7,'vueSlots',8],[],e,s,gg)
var tKX=_v()
_(aJX,tKX)
if(_oz(z,89,e,s,gg)){tKX.wxVkey=1
}
var eLX=_v()
_(aJX,eLX)
if(_oz(z,90,e,s,gg)){eLX.wxVkey=1
}
var bMX=_v()
_(aJX,bMX)
if(_oz(z,91,e,s,gg)){bMX.wxVkey=1
var oNX=_mz(z,'view',['bindtap',92,'class',1,'data-event-opts',2],[],e,s,gg)
var xOX=_v()
_(oNX,xOX)
if(_oz(z,95,e,s,gg)){xOX.wxVkey=1
}
xOX.wxXCkey=1
_(bMX,oNX)
}
tKX.wxXCkey=1
eLX.wxXCkey=1
bMX.wxXCkey=1
_(tSW,aJX)
eTW.wxXCkey=1
eTW.wxXCkey=3
eTW.wxXCkey=3
_(r,tSW)
return r
}
e_[x[27]]={f:m27,j:[],i:[],ti:[],ic:[]}
d_[x[28]]={}
var m28=function(e,s,r,gg){
var z=gz$gwx1_29()
var fQX=_v()
_(r,fQX)
var cRX=function(oTX,hSX,cUX,gg){
var lWX=_v()
_(cUX,lWX)
if(_oz(z,4,oTX,hSX,gg)){lWX.wxVkey=1
var aXX=_mz(z,'u-button',['bind:__l',5,'bind:click',1,'color',2,'data-event-opts',3,'hairline',4,'shape',5,'size',6,'text',7,'type',8,'vueId',9],[],oTX,hSX,gg)
_(lWX,aXX)
}
lWX.wxXCkey=1
lWX.wxXCkey=3
return cUX
}
fQX.wxXCkey=4
_2z(z,2,cRX,e,s,gg,fQX,'item','index','index')
return r
}
e_[x[28]]={f:m28,j:[],i:[],ti:[],ic:[]}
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
	__wxAppCode__['pages/match/components/battle.json'] = {"component":true,"usingComponents":{"navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/battle.wxml'] = [$gwx1, './pages/match/components/battle.wxml'];else __wxAppCode__['pages/match/components/battle.wxml'] = $gwx1( './pages/match/components/battle.wxml' );
		__wxAppCode__['pages/match/components/matchdetail.json'] = {"component":true,"usingComponents":{"battle":"/pages/match/components/battle","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/matchdetail.wxml'] = [$gwx1, './pages/match/components/matchdetail.wxml'];else __wxAppCode__['pages/match/components/matchdetail.wxml'] = $gwx1( './pages/match/components/matchdetail.wxml' );
		__wxAppCode__['pages/match/components/matchgoing.json'] = {"component":true,"usingComponents":{"battle":"/pages/match/components/battle","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/matchgoing.wxml'] = [$gwx1, './pages/match/components/matchgoing.wxml'];else __wxAppCode__['pages/match/components/matchgoing.wxml'] = $gwx1( './pages/match/components/matchgoing.wxml' );
		__wxAppCode__['pages/match/components/notice.json'] = {"component":true,"usingComponents":{"mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","u-tabs":"/uni_modules/uview-ui/components/u-tabs/u-tabs","u-button":"/uni_modules/uview-ui/components/u-button/u-button","u-parse":"/uni_modules/uview-ui/components/u-parse/u-parse","u-popup":"/uni_modules/uview-ui/components/u-popup/u-popup","u--form":"/uni_modules/uview-ui/components/u--form/u--form","u-form-item":"/uni_modules/uview-ui/components/u-form-item/u-form-item","u--input":"/uni_modules/uview-ui/components/u--input/u--input","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/notice.wxml'] = [$gwx1, './pages/match/components/notice.wxml'];else __wxAppCode__['pages/match/components/notice.wxml'] = $gwx1( './pages/match/components/notice.wxml' );
		__wxAppCode__['pages/match/components/notstart.json'] = {"component":true,"usingComponents":{"mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","u--input":"/uni_modules/uview-ui/components/u--input/u--input","u-picker":"/uni_modules/uview-ui/components/u-picker/u-picker","battle":"/pages/match/components/battle","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/notstart.wxml'] = [$gwx1, './pages/match/components/notstart.wxml'];else __wxAppCode__['pages/match/components/notstart.wxml'] = $gwx1( './pages/match/components/notstart.wxml' );
		__wxAppCode__['pages/match/components/over.json'] = {"component":true,"usingComponents":{"mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","u--input":"/uni_modules/uview-ui/components/u--input/u--input","u-picker":"/uni_modules/uview-ui/components/u-picker/u-picker","battle":"/pages/match/components/battle","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/over.wxml'] = [$gwx1, './pages/match/components/over.wxml'];else __wxAppCode__['pages/match/components/over.wxml'] = $gwx1( './pages/match/components/over.wxml' );
		__wxAppCode__['pages/match/components/roundForm.json'] = {"component":true,"usingComponents":{"navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/roundForm.wxml'] = [$gwx1, './pages/match/components/roundForm.wxml'];else __wxAppCode__['pages/match/components/roundForm.wxml'] = $gwx1( './pages/match/components/roundForm.wxml' );
		__wxAppCode__['pages/match/components/roundNumber.json'] = {"component":true,"usingComponents":{"navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/roundNumber.wxml'] = [$gwx1, './pages/match/components/roundNumber.wxml'];else __wxAppCode__['pages/match/components/roundNumber.wxml'] = $gwx1( './pages/match/components/roundNumber.wxml' );
		__wxAppCode__['pages/match/components/roundswiper.json'] = {"component":true,"usingComponents":{"navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/roundswiper.wxml'] = [$gwx1, './pages/match/components/roundswiper.wxml'];else __wxAppCode__['pages/match/components/roundswiper.wxml'] = $gwx1( './pages/match/components/roundswiper.wxml' );
		__wxAppCode__['pages/match/components/score.json'] = {"component":true,"usingComponents":{"mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","tabs":"/pages/match/components/tabs","team-tabs":"/pages/match/components/teamTabs","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/score.wxml'] = [$gwx1, './pages/match/components/score.wxml'];else __wxAppCode__['pages/match/components/score.wxml'] = $gwx1( './pages/match/components/score.wxml' );
		__wxAppCode__['pages/match/components/signForm.json'] = {"component":true,"usingComponents":{"mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","team-tabs":"/pages/match/components/teamTabs","round-swiper":"/pages/match/components/roundswiper","match-battle":"/pages/match/components/over","round-number":"/pages/match/components/roundNumber","round-form":"/pages/match/components/roundForm","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/signForm.wxml'] = [$gwx1, './pages/match/components/signForm.wxml'];else __wxAppCode__['pages/match/components/signForm.wxml'] = $gwx1( './pages/match/components/signForm.wxml' );
		__wxAppCode__['pages/match/components/signup-form.json'] = {"component":true,"usingComponents":{"u--form":"/uni_modules/uview-ui/components/u--form/u--form","u-form-item":"/uni_modules/uview-ui/components/u-form-item/u-form-item","u--input":"/uni_modules/uview-ui/components/u--input/u--input","u-radio-group":"/uni_modules/uview-ui/components/u-radio-group/u-radio-group","u-radio":"/uni_modules/uview-ui/components/u-radio/u-radio","u-upload":"/uni_modules/uview-ui/components/u-upload/u-upload","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/signup-form.wxml'] = [$gwx1, './pages/match/components/signup-form.wxml'];else __wxAppCode__['pages/match/components/signup-form.wxml'] = $gwx1( './pages/match/components/signup-form.wxml' );
		__wxAppCode__['pages/match/components/tabs.json'] = {"component":true,"usingComponents":{"navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/tabs.wxml'] = [$gwx1, './pages/match/components/tabs.wxml'];else __wxAppCode__['pages/match/components/tabs.wxml'] = $gwx1( './pages/match/components/tabs.wxml' );
		__wxAppCode__['pages/match/components/teamTabs.json'] = {"component":true,"usingComponents":{"navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/teamTabs.wxml'] = [$gwx1, './pages/match/components/teamTabs.wxml'];else __wxAppCode__['pages/match/components/teamTabs.wxml'] = $gwx1( './pages/match/components/teamTabs.wxml' );
		__wxAppCode__['pages/match/components/uni-ec-canvas/uni-ec-canvas.json'] = {"component":true,"usingComponents":{"navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/uni-ec-canvas/uni-ec-canvas.wxml'] = [$gwx1, './pages/match/components/uni-ec-canvas/uni-ec-canvas.wxml'];else __wxAppCode__['pages/match/components/uni-ec-canvas/uni-ec-canvas.wxml'] = $gwx1( './pages/match/components/uni-ec-canvas/uni-ec-canvas.wxml' );
		__wxAppCode__['pages/match/components/warwatch.json'] = {"component":true,"usingComponents":{"mescroll-uni":"/uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni","u--input":"/uni_modules/uview-ui/components/u--input/u--input","u-popup":"/uni_modules/uview-ui/components/u-popup/u-popup","u-picker":"/uni_modules/uview-ui/components/u-picker/u-picker","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/components/warwatch.wxml'] = [$gwx1, './pages/match/components/warwatch.wxml'];else __wxAppCode__['pages/match/components/warwatch.wxml'] = $gwx1( './pages/match/components/warwatch.wxml' );
		__wxAppCode__['pages/match/contest.json'] = {"navigationBarTitleText":"网球赛","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-tabs":"/uni_modules/uview-ui/components/u-tabs/u-tabs","u-popup":"/uni_modules/uview-ui/components/u-popup/u-popup","warwatch":"/pages/match/components/warwatch","over":"/pages/match/components/over","sign-form":"/pages/match/components/signForm","notstart":"/pages/match/components/notstart","notice":"/pages/match/components/notice","popup":"/components/popup","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/contest.wxml'] = [$gwx1, './pages/match/contest.wxml'];else __wxAppCode__['pages/match/contest.wxml'] = $gwx1( './pages/match/contest.wxml' );
		__wxAppCode__['pages/match/eventDetails.json'] = {"navigationBarTitleText":"赛事详情","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-swiper":"/uni_modules/uview-ui/components/u-swiper/u-swiper","u-tabs":"/uni_modules/uview-ui/components/u-tabs/u-tabs","u-button":"/uni_modules/uview-ui/components/u-button/u-button","u-parse":"/uni_modules/uview-ui/components/u-parse/u-parse","u-popup":"/uni_modules/uview-ui/components/u-popup/u-popup","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/eventDetails.wxml'] = [$gwx1, './pages/match/eventDetails.wxml'];else __wxAppCode__['pages/match/eventDetails.wxml'] = $gwx1( './pages/match/eventDetails.wxml' );
		__wxAppCode__['pages/match/frequentOperation.json'] = {"navigationBarTitleText":"","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-navbar":"/uni_modules/uview-ui/components/u-navbar/u-navbar","u-icon":"/uni_modules/uview-ui/components/u-icon/u-icon","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/frequentOperation.wxml'] = [$gwx1, './pages/match/frequentOperation.wxml'];else __wxAppCode__['pages/match/frequentOperation.wxml'] = $gwx1( './pages/match/frequentOperation.wxml' );
		__wxAppCode__['pages/match/have.json'] = {"navigationBarTitleText":"网球赛","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-picker":"/uni_modules/uview-ui/components/u-picker/u-picker","match-battle":"/pages/match/components/matchdetail","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/have.wxml'] = [$gwx1, './pages/match/have.wxml'];else __wxAppCode__['pages/match/have.wxml'] = $gwx1( './pages/match/have.wxml' );
		__wxAppCode__['pages/match/index.json'] = {"navigationBarTitleText":"赛事","enablePullDownRefresh":false,"usingComponents":{"navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/index.wxml'] = [$gwx1, './pages/match/index.wxml'];else __wxAppCode__['pages/match/index.wxml'] = $gwx1( './pages/match/index.wxml' );
		__wxAppCode__['pages/match/instApply.json'] = {"navigationBarTitleText":"","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-navbar":"/uni_modules/uview-ui/components/u-navbar/u-navbar","u-icon":"/uni_modules/uview-ui/components/u-icon/u-icon","u--form":"/uni_modules/uview-ui/components/u--form/u--form","u-form-item":"/uni_modules/uview-ui/components/u-form-item/u-form-item","u--input":"/uni_modules/uview-ui/components/u--input/u--input","u--textarea":"/uni_modules/uview-ui/components/u--textarea/u--textarea","u-upload":"/uni_modules/uview-ui/components/u-upload/u-upload","pick-regions":"/components/pick-regions/pick-regions","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/instApply.wxml'] = [$gwx1, './pages/match/instApply.wxml'];else __wxAppCode__['pages/match/instApply.wxml'] = $gwx1( './pages/match/instApply.wxml' );
		__wxAppCode__['pages/match/matchdeatilgoing.json'] = {"navigationBarTitleText":"网球赛","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"match-battle":"/pages/match/components/matchgoing","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/matchdeatilgoing.wxml'] = [$gwx1, './pages/match/matchdeatilgoing.wxml'];else __wxAppCode__['pages/match/matchdeatilgoing.wxml'] = $gwx1( './pages/match/matchdeatilgoing.wxml' );
		__wxAppCode__['pages/match/player.json'] = {"navigationBarTitleText":"","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-icon":"/uni_modules/uview-ui/components/u-icon/u-icon","u-empty":"/uni_modules/uview-ui/components/u-empty/u-empty","u-loadmore":"/uni_modules/uview-ui/components/u-loadmore/u-loadmore","u-picker":"/uni_modules/uview-ui/components/u-picker/u-picker","u-back-top":"/uni_modules/uview-ui/components/u-back-top/u-back-top","uni-ec-canvas":"/pages/match/components/uni-ec-canvas/uni-ec-canvas","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/player.wxml'] = [$gwx1, './pages/match/player.wxml'];else __wxAppCode__['pages/match/player.wxml'] = $gwx1( './pages/match/player.wxml' );
		__wxAppCode__['pages/match/playinfo.json'] = {"navigationBarTitleText":"网球赛","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/playinfo.wxml'] = [$gwx1, './pages/match/playinfo.wxml'];else __wxAppCode__['pages/match/playinfo.wxml'] = $gwx1( './pages/match/playinfo.wxml' );
		__wxAppCode__['pages/match/signup.json'] = {"navigationBarTitleText":"报名","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-button":"/uni_modules/uview-ui/components/u-button/u-button","signup-form":"/pages/match/components/signup-form","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/signup.wxml'] = [$gwx1, './pages/match/signup.wxml'];else __wxAppCode__['pages/match/signup.wxml'] = $gwx1( './pages/match/signup.wxml' );
		__wxAppCode__['pages/match/successful.json'] = {"navigationBarTitleText":"报名成功单","enablePullDownRefresh":false,"navigationStyle":"custom","usingComponents":{"u-search":"/uni_modules/uview-ui/components/u-search/u-search","u-list":"/uni_modules/uview-ui/components/u-list/u-list","u-list-item":"/uni_modules/uview-ui/components/u-list-item/u-list-item","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/successful.wxml'] = [$gwx1, './pages/match/successful.wxml'];else __wxAppCode__['pages/match/successful.wxml'] = $gwx1( './pages/match/successful.wxml' );
		__wxAppCode__['pages/match/summary.json'] = {"navigationBarTitleText":"网球赛","enablePullDownRefresh":false,"navigationStyle":"custom","disableScroll":true,"usingComponents":{"u-tabs":"/uni_modules/uview-ui/components/u-tabs/u-tabs","u-popup":"/uni_modules/uview-ui/components/u-popup/u-popup","warwatch":"/pages/match/components/warwatch","over":"/pages/match/components/over","sign-form":"/pages/match/components/signForm","notstart":"/pages/match/components/notstart","notice":"/pages/match/components/notice","score":"/pages/match/components/score","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/summary.wxml'] = [$gwx1, './pages/match/summary.wxml'];else __wxAppCode__['pages/match/summary.wxml'] = $gwx1( './pages/match/summary.wxml' );
		__wxAppCode__['pages/match/teamForm.json'] = {"navigationBarTitleText":"","enablePullDownRefresh":false,"usingComponents":{"u-button":"/uni_modules/uview-ui/components/u-button/u-button","navbar":"/components/navbar","van-cell":"/wxcomponents/vant/cell/index","van-collapse":"/wxcomponents/vant/collapse/index","van-collapse-item":"/wxcomponents/vant/collapse-item/index","van-icon":"/wxcomponents/vant/icon/index"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/match/teamForm.wxml'] = [$gwx1, './pages/match/teamForm.wxml'];else __wxAppCode__['pages/match/teamForm.wxml'] = $gwx1( './pages/match/teamForm.wxml' );
	
	define("pages/match/common/vendor.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/common/vendor"],{"7ccb":function(t,e,n){(function(i,r){var o,a,s,l=n("7037");!function(n,i){"object"==l(e)&&void 0!==t?i(e):(a=[e],void 0===(s="function"==typeof(o=i)?o.apply(e,a):o)||(t.exports=s))}(0,(function(t){"undefined"!=typeof window?u=window.__DEV__:void 0!==i&&(u=i.__DEV__);var e=u=void 0===u||u,n=2311,o="object"==(void 0===r?"undefined":l(r))&&"function"==typeof r.getSystemInfoSync?{browser:{},os:{},node:!1,wxa:!0,canvasSupported:!0,svgSupported:!1,touchEventsSupported:!0,domSupported:!1}:"undefined"==typeof document&&"undefined"!=typeof self?{browser:{},os:{},node:!1,worker:!0,canvasSupported:!0,domSupported:!1}:"undefined"==typeof navigator?{browser:{},os:{},node:!0,worker:!1,canvasSupported:!0,svgSupported:!0,domSupported:!1}:function(t){var e={},n=t.match(/Firefox\/([\d.]+)/),i=t.match(/MSIE\s([\d.]+)/)||t.match(/Trident\/.+?rv:(([\d.]+))/),r=t.match(/Edge\/([\d.]+)/);return t=/micromessenger/i.test(t),n&&(e.firefox=!0,e.version=n[1]),i&&(e.ie=!0,e.version=i[1]),r&&(e.edge=!0,e.version=r[1]),t&&(e.weChat=!0),{browser:e,os:{},node:!1,canvasSupported:!!document.createElement("canvas").getContext,svgSupported:"undefined"!=typeof SVGRect,touchEventsSupported:"ontouchstart"in window&&!e.ie&&!e.edge,pointerEventsSupported:"onpointerdown"in window&&(e.edge||e.ie&&11<=e.version),domSupported:"undefined"!=typeof document}}(navigator.userAgent),a={"[object Function]":1,"[object RegExp]":1,"[object Date]":1,"[object Error]":1,"[object CanvasGradient]":1,"[object CanvasPattern]":1,"[object Image]":1,"[object Canvas]":1},s={"[object Int8Array]":1,"[object Uint8Array]":1,"[object Uint8ClampedArray]":1,"[object Int16Array]":1,"[object Uint16Array]":1,"[object Int32Array]":1,"[object Uint32Array]":1,"[object Float32Array]":1,"[object Float64Array]":1},h=Object.prototype.toString,u=Array.prototype,c=u.forEach,d=u.filter,f=u.slice,p=u.map,g=u.reduce,m={};function y(t){if(null==t||"object"!=l(t))return t;var e=t,n=h.call(t);if("[object Array]"===n){if(!Z(t)){e=[];for(var i=0,r=t.length;i<r;i++)e[i]=y(t[i])}}else if(s[n]){if(!Z(t)){var o=t.constructor;if(t.constructor.from)e=o.from(t);else for(e=new o(t.length),i=0,r=t.length;i<r;i++)e[i]=y(t[i])}}else if(!a[n]&&!Z(t)&&!B(t))for(var u in e={},t)t.hasOwnProperty(u)&&(e[u]=y(t[u]));return e}function v(t,e,n){if(!z(e)||!z(t))return n?y(e):t;for(var i in e){var r,o;e.hasOwnProperty(i)&&(r=t[i],!z(o=e[i])||!z(r)||O(o)||O(r)||B(o)||B(r)||R(o)||R(r)||Z(o)||Z(r)?!n&&i in t||(t[i]=y(e[i])):v(r,o,n))}return t}function _(t,e){for(var n in e)e.hasOwnProperty(n)&&(t[n]=e[n]);return t}function x(t,e,n){for(var i in e)e.hasOwnProperty(i)&&(n?null!=e[i]:null==t[i])&&(t[i]=e[i]);return t}var w,b=function(){return m.createCanvas()};function M(t,e){if(t){if(t.indexOf)return t.indexOf(e);for(var n=0,i=t.length;n<i;n++)if(t[n]===e)return n}return-1}function S(t,e){var n,i=t.prototype;function r(){}for(n in r.prototype=e.prototype,t.prototype=new r,i)i.hasOwnProperty(n)&&(t.prototype[n]=i[n]);(t.prototype.constructor=t).superClass=e}function C(t,e,n){x(t="prototype"in t?t.prototype:t,e="prototype"in e?e.prototype:e,n)}function T(t){if(t)return"string"!=typeof t&&"number"==typeof t.length}function k(t,e,n){if(t&&e)if(t.forEach&&t.forEach===c)t.forEach(e,n);else if(t.length===+t.length)for(var i=0,r=t.length;i<r;i++)e.call(n,t[i],i,t);else for(var o in t)t.hasOwnProperty(o)&&e.call(n,t[o],o,t)}function I(t,e,n){if(t&&e){if(t.map&&t.map===p)return t.map(e,n);for(var i=[],r=0,o=t.length;r<o;r++)i.push(e.call(n,t[r],r,t));return i}}function D(t,e,n){if(t&&e){if(t.filter&&t.filter===d)return t.filter(e,n);for(var i=[],r=0,o=t.length;r<o;r++)e.call(n,t[r],r,t)&&i.push(t[r]);return i}}function A(t,e){var n=f.call(arguments,2);return function(){return t.apply(e,n.concat(f.call(arguments)))}}function L(t){var e=f.call(arguments,1);return function(){return t.apply(this,e.concat(f.call(arguments)))}}function O(t){return"[object Array]"===h.call(t)}function P(t){return"function"==typeof t}function E(t){return"[object String]"===h.call(t)}function z(t){var e=l(t);return"function"==e||!!t&&"object"==e}function R(t){return a[h.call(t)]}function N(t){return!!s[h.call(t)]}function B(t){return"object"==l(t)&&"number"==typeof t.nodeType&&"object"==l(t.ownerDocument)}function F(t){return t!=t}function V(){for(var t=0,e=arguments.length;t<e;t++)if(null!=arguments[t])return arguments[t]}function H(t,e){return null!=t?t:e}function W(t,e,n){return null!=t?t:null!=e?e:n}function G(){return Function.call.apply(f,arguments)}function X(t){var e;return"number"==typeof t?[t,t,t,t]:2===(e=t.length)?[t[0],t[1],t[0],t[1]]:3===e?[t[0],t[1],t[2],t[1]]:t}function U(t,e){if(!t)throw new Error(e)}function q(t){return null==t?null:"function"==typeof t.trim?t.trim():t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"")}m.createCanvas=function(){return document.createElement("canvas")};var Y="__ec_primitive__";function j(t){t[Y]=!0}function Z(t){return t[Y]}function $(t){var e=O(t),n=(this.data={},this);function i(t,i){e?n.set(t,i):n.set(i,t)}t instanceof $?t.each(i):t&&k(t,i)}function K(t){return new $(t)}function Q(){}$.prototype={constructor:$,get:function(t){return this.data.hasOwnProperty(t)?this.data[t]:null},set:function(t,e){return this.data[t]=e},each:function(t,e){for(var n in void 0!==e&&(t=A(t,e)),this.data)this.data.hasOwnProperty(n)&&t(this.data[n],n)},removeKey:function(t){delete this.data[t]}};var J="undefined"==typeof Float32Array?Array:Float32Array;function tt(t,e){var n=new J(2);return null==e&&(e=0),n[0]=t=null==t?0:t,n[1]=e,n}function et(t){var e=new J(2);return e[0]=t[0],e[1]=t[1],e}function nt(t,e,n){return t[0]=e[0]+n[0],t[1]=e[1]+n[1],t}function it(t,e,n){t[0]=e[0]-n[0],t[1]=e[1]-n[1]}function rt(t,e,n){t[0]=e[0]*n,t[1]=e[1]*n}function ot(t,e){return Math.sqrt((t[0]-e[0])*(t[0]-e[0])+(t[1]-e[1])*(t[1]-e[1]))}var at=ot,st=function(t,e){return(t[0]-e[0])*(t[0]-e[0])+(t[1]-e[1])*(t[1]-e[1])};function lt(t,e,n){var i=e[0];return e=e[1],t[0]=n[0]*i+n[2]*e+n[4],t[1]=n[1]*i+n[3]*e+n[5],t}function ht(t,e,n){return t[0]=Math.min(e[0],n[0]),t[1]=Math.min(e[1],n[1]),t}function ut(t,e,n){return t[0]=Math.max(e[0],n[0]),t[1]=Math.max(e[1],n[1]),t}function ct(){this.on("mousedown",this._dragStart,this),this.on("mousemove",this._drag,this),this.on("mouseup",this._dragEnd,this)}function dt(t,e){return{target:t,topTarget:e&&e.topTarget}}function ft(t){this._$handlers={},this._$eventProcessor=t}ct.prototype={constructor:ct,_dragStart:function(t){for(var e=t.target;e&&!e.draggable;)e=e.parent;e&&((this._draggingTarget=e).dragging=!0,this._x=t.offsetX,this._y=t.offsetY,this.dispatchToElement(dt(e,t),"dragstart",t.event))},_drag:function(t){var e,n,i,r,o=this._draggingTarget;o&&(e=t.offsetX,n=t.offsetY,i=e-this._x,r=n-this._y,this._x=e,this._y=n,o.drift(i,r,t),this.dispatchToElement(dt(o,t),"drag",t.event),i=this.findHover(e,n,o).target,r=this._dropTarget,o!==(this._dropTarget=i))&&(r&&i!==r&&this.dispatchToElement(dt(r,t),"dragleave",t.event),i)&&i!==r&&this.dispatchToElement(dt(i,t),"dragenter",t.event)},_dragEnd:function(t){var e=this._draggingTarget;e&&(e.dragging=!1),this.dispatchToElement(dt(e,t),"dragend",t.event),this._dropTarget&&this.dispatchToElement(dt(this._dropTarget,t),"drop",t.event),this._draggingTarget=null,this._dropTarget=null}};var pt=Array.prototype.slice;function gt(t,e,n,i,r,o){var a=t._$handlers;if("function"==typeof n&&(r=i,i=n,n=null),i&&e){h=n,l=(l=t)._$eventProcessor,n=h=null!=h&&l&&l.normalizeQuery?l.normalizeQuery(h):h,a[e]||(a[e]=[]);for(var s=0;s<a[e].length;s++)if(a[e][s].h===i)return t;var l={h:i,one:o,query:n,ctx:r||t,callAtLast:i.zrEventfulCallAtLast},h=a[e].length-1;(o=a[e][h])&&o.callAtLast?a[e].splice(h,0,l):a[e].push(l)}return t}ft.prototype={constructor:ft,one:function(t,e,n,i){return gt(this,t,e,n,i,!0)},on:function(t,e,n,i){return gt(this,t,e,n,i,!1)},isSilent:function(t){var e=this._$handlers;return!e[t]||!e[t].length},off:function(t,e){var n=this._$handlers;if(t)if(e){if(n[t]){for(var i=[],r=0,o=n[t].length;r<o;r++)n[t][r].h!==e&&i.push(n[t][r]);n[t]=i}n[t]&&0===n[t].length&&delete n[t]}else delete n[t];else this._$handlers={};return this},trigger:function(t){var e=this._$handlers[t],n=this._$eventProcessor;if(e)for(var i=arguments,r=i.length,o=(3<r&&(i=pt.call(i,1)),e.length),a=0;a<o;){var s=e[a];if(n&&n.filter&&null!=s.query&&!n.filter(t,s.query))a++;else{switch(r){case 1:s.h.call(s.ctx);break;case 2:s.h.call(s.ctx,i[1]);break;case 3:s.h.call(s.ctx,i[1],i[2]);break;default:s.h.apply(s.ctx,i)}s.one?(e.splice(a,1),o--):a++}}return n&&n.afterTrigger&&n.afterTrigger(t),this},triggerWithContext:function(t){var e=this._$handlers[t],n=this._$eventProcessor;if(e)for(var i=arguments,r=i.length,o=(i=4<r?pt.call(i,1,i.length-1):i)[i.length-1],a=e.length,s=0;s<a;){var l=e[s];if(n&&n.filter&&null!=l.query&&!n.filter(t,l.query))s++;else{switch(r){case 1:l.h.call(o);break;case 2:l.h.call(o,i[1]);break;case 3:l.h.call(o,i[1],i[2]);break;default:l.h.apply(o,i)}l.one?(e.splice(s,1),a--):s++}}return n&&n.afterTrigger&&n.afterTrigger(t),this}};var mt=Math.log(2);function yt(t,e,n,i,r,o){var a,s=i+"-"+r,l=t.length;if(o.hasOwnProperty(s))return o[s];if(1===e)return a=Math.round(Math.log((1<<l)-1&~r)/mt),t[n][a];for(var h=i|1<<n,u=n+1;i&1<<u;)u++;for(var c=0,d=0,f=0;d<l;d++){var p=1<<d;p&r||(c+=(f%2?-1:1)*t[n][d]*yt(t,e-1,u,h,r|p,o),f++)}return o[s]=c}function vt(t,e){var n=[[t[0],t[1],1,0,0,0,-e[0]*t[0],-e[0]*t[1]],[0,0,0,t[0],t[1],1,-e[1]*t[0],-e[1]*t[1]],[t[2],t[3],1,0,0,0,-e[2]*t[2],-e[2]*t[3]],[0,0,0,t[2],t[3],1,-e[3]*t[2],-e[3]*t[3]],[t[4],t[5],1,0,0,0,-e[4]*t[4],-e[4]*t[5]],[0,0,0,t[4],t[5],1,-e[5]*t[4],-e[5]*t[5]],[t[6],t[7],1,0,0,0,-e[6]*t[6],-e[6]*t[7]],[0,0,0,t[6],t[7],1,-e[7]*t[6],-e[7]*t[7]]],i={},r=yt(n,8,0,0,0,i);if(0!==r){for(var o=[],a=0;a<8;a++)for(var s=0;s<8;s++)null==o[s]&&(o[s]=0),o[s]+=((a+s)%2?-1:1)*yt(n,7,0===a?1:0,1<<a,1<<s,i)/r*e[a];return function(t,e,n){var i=e*o[6]+n*o[7]+1;t[0]=(e*o[0]+n*o[1]+o[2])/i,t[1]=(e*o[3]+n*o[4]+o[5])/i}}}var _t="___zrEVENTSAVED";function xt(t){return"CANVAS"===t.nodeName.toUpperCase()}var wt="undefined"!=typeof window&&!!window.addEventListener,bt=/^(?:mouse|pointer|contextmenu|drag|drop)|click/,Mt=[];function St(t,e,n,i){return n=n||{},i||!o.canvasSupported?Ct(t,e,n):o.browser.firefox&&null!=e.layerX&&e.layerX!==e.offsetX?(n.zrX=e.layerX,n.zrY=e.layerY):null!=e.offsetX?(n.zrX=e.offsetX,n.zrY=e.offsetY):Ct(t,e,n),n}function Ct(t,e,n){if(o.domSupported&&t.getBoundingClientRect){var i,r=e.clientX;if(e=e.clientY,xt(t))return i=t.getBoundingClientRect(),n.zrX=r-i.left,void(n.zrY=e-i.top);if(function(t,e,n,i,r){if(e.getBoundingClientRect&&o.domSupported&&!xt(e)){var a=e[_t]||(e[_t]={});if(e=function(t,e,n){for(var i="trans",r=e[i],o=e.srcCoords,a=!0,s=[],l=[],h=0;h<4;h++){var u=t[h].getBoundingClientRect(),c=2*h,d=u.left;u=u.top,s.push(d,u),a=a&&o&&d===o[c]&&u===o[1+c],l.push(t[h].offsetLeft,t[h].offsetTop)}return a&&r?r:(e.srcCoords=s,e[i]=vt(s,l))}(function(t,e){var n=e.markers;if(!n){n=e.markers=[];for(var i=["left","right"],r=["top","bottom"],o=0;o<4;o++){var a=document.createElement("div"),s=o%2,l=(o>>1)%2;a.style.cssText=["position: absolute","visibility: hidden","padding: 0","margin: 0","border-width: 0","user-select: none","width:0","height:0",i[s]+":0",r[l]+":0",i[1-s]+":auto",r[1-l]+":auto",""].join("!important;"),t.appendChild(a),n.push(a)}}return n}(e,a),a))return e(t,n,i),1}}(Mt,t,r,e))return n.zrX=Mt[0],void(n.zrY=Mt[1])}n.zrX=n.zrY=0}function Tt(t){return t||window.event}function kt(t,e,n){var i;return null==(e=Tt(e)).zrX&&((i=e.type)&&0<=i.indexOf("touch")?(i=("touchend"!==i?e.targetTouches:e.changedTouches)[0])&&St(t,i,e,n):(St(t,e,e,n),e.zrDelta=e.wheelDelta?e.wheelDelta/120:-(e.detail||0)/3),i=e.button,null==e.which&&void 0!==i&&bt.test(e.type))&&(e.which=1&i?1:2&i?3:4&i?2:0),e}function It(){this._track=[]}var Dt=wt?function(t){t.preventDefault(),t.stopPropagation(),t.cancelBubble=!0}:function(t){t.returnValue=!1,t.cancelBubble=!0};function At(t){var e=t[1][0]-t[0][0];return t=t[1][1]-t[0][1],Math.sqrt(e*e+t*t)}It.prototype={constructor:It,recognize:function(t,e,n){return this._doTrack(t,e,n),this._recognize(t)},clear:function(){return this._track.length=0,this},_doTrack:function(t,e,n){var i=t.touches;if(i){for(var r={points:[],touches:[],target:e,event:t},o=0,a=i.length;o<a;o++){var s=i[o],l=St(n,s,{});r.points.push([l.zrX,l.zrY]),r.touches.push(s)}this._track.push(r)}},_recognize:function(t){for(var e in Lt)if(Lt.hasOwnProperty(e)&&(e=Lt[e](this._track,t)))return e}};var Lt={pinch:function(t,e){var n,i=t.length;if(i)return n=(t[i-1]||{}).points,(i=(t[i-2]||{}).points||n)&&1<i.length&&n&&1<n.length?(i=At(n)/At(i),isFinite(i)||(i=1),e.pinchScale=i,i=[(n[0][0]+n[1][0])/2,(n[0][1]+n[1][1])/2],e.pinchX=i[0],e.pinchY=i[1],{type:"pinch",target:t[0].target,event:e}):void 0}};function Ot(){Dt(this.event)}function Pt(){}function Et(t,e,n,i){ft.call(this),this.storage=t,this.painter=e,this.painterRoot=i,n=n||new Pt,this.proxy=null,this._hovered={},this._lastTouchMoment,this._lastX,this._lastY,this._gestureMgr,ct.call(this),this.setHandlerProxy(n)}Pt.prototype.dispose=function(){};var zt=["click","dblclick","mousewheel","mouseout","mouseup","mousedown","mousemove","contextmenu"];function Rt(t,e,n){return t=t.painter,e<0||e>t.getWidth()||n<0||n>t.getHeight()}Et.prototype={constructor:Et,setHandlerProxy:function(t){this.proxy&&this.proxy.dispose(),t&&(k(zt,(function(e){t.on&&t.on(e,this[e],this)}),this),t.handler=this),this.proxy=t},mousemove:function(t){var e=t.zrX,n=t.zrY,i=Rt(this,e,n),r=this._hovered,o=r.target;o&&!o.__zr&&(o=(r=this.findHover(r.x,r.y)).target),e=(i=this._hovered=i?{x:e,y:n}:this.findHover(e,n)).target,(n=this.proxy).setCursor&&n.setCursor(e?e.cursor:"default"),o&&e!==o&&this.dispatchToElement(r,"mouseout",t),this.dispatchToElement(i,"mousemove",t),e&&e!==o&&this.dispatchToElement(i,"mouseover",t)},mouseout:function(t){var e=t.zrEventControl,n=t.zrIsToLocalDOM;"only_globalout"!==e&&this.dispatchToElement(this._hovered,"mouseout",t),"no_globalout"===e||n||this.trigger("globalout",{type:"globalout",event:t})},resize:function(t){this._hovered={}},dispatch:function(t,e){(t=this[t])&&t.call(this,e)},dispose:function(){this.proxy.dispose(),this.storage=this.proxy=this.painter=null},setCursorStyle:function(t){var e=this.proxy;e.setCursor&&e.setCursor(t)},dispatchToElement:function(t,e,n){var i=(t=t||{}).target;if(!i||!i.silent){for(var r="on"+e,o={type:e,event:n,target:(t=t).target,topTarget:t.topTarget,cancelBubble:!1,offsetX:n.zrX,offsetY:n.zrY,gestureEvent:n.gestureEvent,pinchX:n.pinchX,pinchY:n.pinchY,pinchScale:n.pinchScale,wheelDelta:n.zrDelta,zrByTouch:n.zrByTouch,which:n.which,stop:Ot};i&&(i[r]&&(o.cancelBubble=i[r].call(i,o)),i.trigger(e,o),i=i.parent,!o.cancelBubble););o.cancelBubble||(this.trigger(e,o),this.painter&&this.painter.eachOtherLayer((function(t){"function"==typeof t[r]&&t[r].call(t,o),t.trigger&&t.trigger(e,o)})))}},findHover:function(t,e,n){for(var i,r=this.storage.getDisplayList(),o={x:t,y:e},a=r.length-1;0<=a;a--)if(r[a]!==n&&!r[a].ignore&&(i=function(t,e,n){if(t[t.rectHover?"rectContain":"contain"](e,n)){for(var i,r=t;r;){if(r.clipPath&&!r.clipPath.contain(e,n))return!1;r.silent&&(i=!0),r=r.parent}return!i||"silent"}return!1}(r[a],t,e))&&(o.topTarget||(o.topTarget=r[a]),"silent"!==i)){o.target=r[a];break}return o},processGesture:function(t,e){this._gestureMgr||(this._gestureMgr=new It);var n=this._gestureMgr,i=("start"===e&&n.clear(),n.recognize(t,this.findHover(t.zrX,t.zrY,null).target,this.proxy.dom));"end"===e&&n.clear(),i&&(e=i.type,t.gestureEvent=e,this.dispatchToElement({target:i.target},e,i.event))}},k(["click","mousedown","mouseup","mousewheel","dblclick","contextmenu"],(function(t){Et.prototype[t]=function(e){var n,i,r=e.zrX,o=e.zrY,a=Rt(this,r,o);if("mouseup"===t&&a||(i=(n=this.findHover(r,o)).target),"mousedown"===t)this._downEl=i,this._downPoint=[e.zrX,e.zrY],this._upEl=i;else if("mouseup"===t)this._upEl=i;else if("click"===t){if(this._downEl!==this._upEl||!this._downPoint||4<at(this._downPoint,[e.zrX,e.zrY]))return;this._downPoint=null}this.dispatchToElement(n,t,e)}})),C(Et,ft),C(Et,ct);var Nt="undefined"==typeof Float32Array?Array:Float32Array;function Bt(){var t=new Nt(6);return Ft(t),t}function Ft(t){return t[0]=1,t[1]=0,t[2]=0,t[3]=1,t[4]=0,t[5]=0,t}function Vt(t,e,n){var i=e[0]*n[0]+e[2]*n[1],r=e[1]*n[0]+e[3]*n[1],o=e[0]*n[2]+e[2]*n[3],a=e[1]*n[2]+e[3]*n[3],s=e[0]*n[4]+e[2]*n[5]+e[4];return n=e[1]*n[4]+e[3]*n[5]+e[5],t[0]=i,t[1]=r,t[2]=o,t[3]=a,t[4]=s,t[5]=n,t}function Ht(t,e,n){t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4]+n[0],t[5]=e[5]+n[1]}function Wt(t,e,n){var i=e[0],r=e[2],o=e[4],a=e[1],s=e[3],l=(e=e[5],Math.sin(n));n=Math.cos(n),t[0]=i*n+a*l,t[1]=-i*l+a*n,t[2]=r*n+s*l,t[3]=-r*l+n*s,t[4]=n*o+l*e,t[5]=n*e-l*o}function Gt(t,e,n){var i=n[0];n=n[1],t[0]=e[0]*i,t[1]=e[1]*n,t[2]=e[2]*i,t[3]=e[3]*n,t[4]=e[4]*i,t[5]=e[5]*n}var Xt=Ft;function Ut(t){return 5e-5<t||t<-5e-5}function qt(t){(t=t||{}).position||(this.position=[0,0]),null==t.rotation&&(this.rotation=0),t.scale||(this.scale=[1,1]),this.origin=this.origin||null}var Yt=((u=qt.prototype).transform=null,u.needLocalTransform=function(){return Ut(this.rotation)||Ut(this.position[0])||Ut(this.position[1])||Ut(this.scale[0]-1)||Ut(this.scale[1]-1)},[]),jt=(u.updateTransform=function(){var t,e,n,i,r,o=this.parent,a=o&&o.transform,s=this.needLocalTransform(),l=this.transform;s||a?(l=l||Bt(),s?this.getLocalTransform(l):Xt(l),a&&(s?Vt(l,o.transform,l):(a=l,s=o.transform,a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5])),this.transform=l,null!=(o=this.globalScaleRatio)&&1!==o&&(this.getGlobalScale(Yt),s=((Yt[1]-(a=Yt[1]<0?-1:1))*o+a)/Yt[1]||0,l[0]*=o=((Yt[0]-(a=Yt[0]<0?-1:1))*o+a)/Yt[0]||0,l[1]*=o,l[2]*=s,l[3]*=s),this.invTransform=this.invTransform||Bt(),a=this.invTransform,s=(o=l)[0],t=o[2],e=o[4],n=o[1],i=o[3],o=o[5],(r=s*i-n*t)&&(a[0]=i*(r=1/r),a[1]=-n*r,a[2]=-t*r,a[3]=s*r,a[4]=(t*o-i*e)*r,a[5]=(n*e-s*o)*r)):l&&Xt(l)},u.getLocalTransform=function(t){return qt.getLocalTransform(this,t)},u.setTransform=function(t){var e=this.transform,n=t.dpr||1;e?t.setTransform(n*e[0],n*e[1],n*e[2],n*e[3],n*e[4],n*e[5]):t.setTransform(n,0,0,n,0,0)},u.restoreTransform=function(t){var e=t.dpr||1;t.setTransform(e,0,0,e,0,0)},[]),Zt=Bt(),$t=(u.setLocalTransform=function(t){var e,n,i,r;t&&(e=t[0]*t[0]+t[1]*t[1],n=t[2]*t[2]+t[3]*t[3],i=this.position,r=this.scale,Ut(e-1)&&(e=Math.sqrt(e)),Ut(n-1)&&(n=Math.sqrt(n)),t[0]<0&&(e=-e),t[3]<0&&(n=-n),i[0]=t[4],i[1]=t[5],r[0]=e,r[1]=n,this.rotation=Math.atan2(-t[1]/n,t[0]/e))},u.decomposeTransform=function(){var t,e;this.transform&&(e=this.parent,t=this.transform,e&&e.transform&&(Vt(jt,e.invTransform,t),t=jt),(e=this.origin)&&(e[0]||e[1])&&(Zt[4]=e[0],Zt[5]=e[1],Vt(jt,t,Zt),jt[4]-=e[0],jt[5]-=e[1],t=jt),this.setLocalTransform(t))},u.getGlobalScale=function(t){var e=this.transform;return t=t||[],e?(t[0]=Math.sqrt(e[0]*e[0]+e[1]*e[1]),t[1]=Math.sqrt(e[2]*e[2]+e[3]*e[3]),e[0]<0&&(t[0]=-t[0]),e[3]<0&&(t[1]=-t[1])):(t[0]=1,t[1]=1),t},u.transformCoordToLocal=function(t,e){return t=[t,e],(e=this.invTransform)&&lt(t,t,e),t},u.transformCoordToGlobal=function(t,e){return t=[t,e],(e=this.transform)&&lt(t,t,e),t},qt.getLocalTransform=function(t,e){Xt(e=e||[]);var n=t.origin,i=t.scale||[1,1],r=t.rotation||0;return t=t.position||[0,0],n&&(e[4]-=n[0],e[5]-=n[1]),Gt(e,e,i),r&&Wt(e,e,r),n&&(e[4]+=n[0],e[5]+=n[1]),e[4]+=t[0],e[5]+=t[1],e},{linear:function(t){return t},quadraticIn:function(t){return t*t},quadraticOut:function(t){return t*(2-t)},quadraticInOut:function(t){return(t*=2)<1?.5*t*t:-.5*(--t*(t-2)-1)},cubicIn:function(t){return t*t*t},cubicOut:function(t){return--t*t*t+1},cubicInOut:function(t){return(t*=2)<1?.5*t*t*t:.5*((t-=2)*t*t+2)},quarticIn:function(t){return t*t*t*t},quarticOut:function(t){return 1- --t*t*t*t},quarticInOut:function(t){return(t*=2)<1?.5*t*t*t*t:-.5*((t-=2)*t*t*t-2)},quinticIn:function(t){return t*t*t*t*t},quinticOut:function(t){return--t*t*t*t*t+1},quinticInOut:function(t){return(t*=2)<1?.5*t*t*t*t*t:.5*((t-=2)*t*t*t*t+2)},sinusoidalIn:function(t){return 1-Math.cos(t*Math.PI/2)},sinusoidalOut:function(t){return Math.sin(t*Math.PI/2)},sinusoidalInOut:function(t){return.5*(1-Math.cos(Math.PI*t))},exponentialIn:function(t){return 0===t?0:Math.pow(1024,t-1)},exponentialOut:function(t){return 1===t?1:1-Math.pow(2,-10*t)},exponentialInOut:function(t){return 0===t?0:1===t?1:(t*=2)<1?.5*Math.pow(1024,t-1):.5*(2-Math.pow(2,-10*(t-1)))},circularIn:function(t){return 1-Math.sqrt(1-t*t)},circularOut:function(t){return Math.sqrt(1- --t*t)},circularInOut:function(t){return(t*=2)<1?-.5*(Math.sqrt(1-t*t)-1):.5*(Math.sqrt(1-(t-=2)*t)+1)},elasticIn:function(t){var e,n=.1;return 0===t?0:1===t?1:(e=!n||n<1?(n=1,.1):.4*Math.asin(1/n)/(2*Math.PI),-n*Math.pow(2,10*--t)*Math.sin((t-e)*(2*Math.PI)/.4))},elasticOut:function(t){var e,n=.1;return 0===t?0:1===t?1:(e=!n||n<1?(n=1,.1):.4*Math.asin(1/n)/(2*Math.PI),n*Math.pow(2,-10*t)*Math.sin((t-e)*(2*Math.PI)/.4)+1)},elasticInOut:function(t){var e,n=.1;return 0===t?0:1===t?1:(e=!n||n<1?(n=1,.1):.4*Math.asin(1/n)/(2*Math.PI),(t*=2)<1?n*Math.pow(2,10*--t)*Math.sin((t-e)*(2*Math.PI)/.4)*-.5:n*Math.pow(2,-10*--t)*Math.sin((t-e)*(2*Math.PI)/.4)*.5+1)},backIn:function(t){return t*t*(2.70158*t-1.70158)},backOut:function(t){return--t*t*(2.70158*t+1.70158)+1},backInOut:function(t){var e=2.5949095;return(t*=2)<1?t*t*((1+e)*t-e)*.5:.5*((t-=2)*t*((1+e)*t+e)+2)},bounceIn:function(t){return 1-$t.bounceOut(1-t)},bounceOut:function(t){return t<1/2.75?7.5625*t*t:t<2/2.75?7.5625*(t-=1.5/2.75)*t+.75:t<2.5/2.75?7.5625*(t-=2.25/2.75)*t+.9375:7.5625*(t-=2.625/2.75)*t+.984375},bounceInOut:function(t){return t<.5?.5*$t.bounceIn(2*t):.5*$t.bounceOut(2*t-1)+.5}});function Kt(t){this._target=t.target,this._life=t.life||1e3,this._delay=t.delay||0,this._initialized=!1,this.loop=null!=t.loop&&t.loop,this.gap=t.gap||0,this.easing=t.easing||"Linear",this.onframe=t.onframe,this.ondestroy=t.ondestroy,this.onrestart=t.onrestart,this._pausedTime=0,this._paused=!1}function Qt(){this.head=null,this.tail=null,this._len=0}function Jt(t){this._list=new Qt,this._map={},this._maxSize=t||10,this._lastRemovedEntry=null}Kt.prototype={constructor:Kt,step:function(t,e){var n;if(this._initialized||(this._startTime=t+this._delay,this._initialized=!0),this._paused)this._pausedTime+=e;else if(!((e=(t-this._startTime-this._pausedTime)/this._life)<0))return e=Math.min(e,1),n="function"==typeof(n="string"==typeof(n=this.easing)?$t[n]:n)?n(e):e,this.fire("frame",n),1===e?this.loop?(this.restart(t),"restart"):(this._needsRemove=!0,"destroy"):null},restart:function(t){var e=(t-this._startTime-this._pausedTime)%this._life;this._startTime=t-e+this.gap,this._pausedTime=0,this._needsRemove=!1},fire:function(t,e){this[t="on"+t]&&this[t](this._target,e)},pause:function(){this._paused=!0},resume:function(){this._paused=!1}};var te=((u=Qt.prototype).insert=function(t){return t=new te(t),this.insertEntry(t),t},u.insertEntry=function(t){this.head?((this.tail.next=t).prev=this.tail,t.next=null,this.tail=t):this.head=this.tail=t,this._len++},u.remove=function(t){var e=t.prev,n=t.next;e?e.next=n:this.head=n,n?n.prev=e:this.tail=e,t.next=t.prev=null,this._len--},u.len=function(){return this._len},u.clear=function(){this.head=this.tail=null,this._len=0},function(t){this.value=t,this.next,this.prev}),ee=((u=Jt.prototype).put=function(t,e){var n,i,r=this._list,o=this._map,a=null;return null==o[t]&&(i=r.len(),n=this._lastRemovedEntry,i>=this._maxSize&&0<i&&(i=r.head,r.remove(i),delete o[i.key],a=i.value,this._lastRemovedEntry=i),n?n.value=e:n=new te(e),n.key=t,r.insertEntry(n),o[t]=n),a},u.get=function(t){t=this._map[t];var e=this._list;if(null!=t)return t!==e.tail&&(e.remove(t),e.insertEntry(t)),t.value},u.clear=function(){this._list.clear(),this._map={}},{transparent:[0,0,0,0],aliceblue:[240,248,255,1],antiquewhite:[250,235,215,1],aqua:[0,255,255,1],aquamarine:[127,255,212,1],azure:[240,255,255,1],beige:[245,245,220,1],bisque:[255,228,196,1],black:[0,0,0,1],blanchedalmond:[255,235,205,1],blue:[0,0,255,1],blueviolet:[138,43,226,1],brown:[165,42,42,1],burlywood:[222,184,135,1],cadetblue:[95,158,160,1],chartreuse:[127,255,0,1],chocolate:[210,105,30,1],coral:[255,127,80,1],cornflowerblue:[100,149,237,1],cornsilk:[255,248,220,1],crimson:[220,20,60,1],cyan:[0,255,255,1],darkblue:[0,0,139,1],darkcyan:[0,139,139,1],darkgoldenrod:[184,134,11,1],darkgray:[169,169,169,1],darkgreen:[0,100,0,1],darkgrey:[169,169,169,1],darkkhaki:[189,183,107,1],darkmagenta:[139,0,139,1],darkolivegreen:[85,107,47,1],darkorange:[255,140,0,1],darkorchid:[153,50,204,1],darkred:[139,0,0,1],darksalmon:[233,150,122,1],darkseagreen:[143,188,143,1],darkslateblue:[72,61,139,1],darkslategray:[47,79,79,1],darkslategrey:[47,79,79,1],darkturquoise:[0,206,209,1],darkviolet:[148,0,211,1],deeppink:[255,20,147,1],deepskyblue:[0,191,255,1],dimgray:[105,105,105,1],dimgrey:[105,105,105,1],dodgerblue:[30,144,255,1],firebrick:[178,34,34,1],floralwhite:[255,250,240,1],forestgreen:[34,139,34,1],fuchsia:[255,0,255,1],gainsboro:[220,220,220,1],ghostwhite:[248,248,255,1],gold:[255,215,0,1],goldenrod:[218,165,32,1],gray:[128,128,128,1],green:[0,128,0,1],greenyellow:[173,255,47,1],grey:[128,128,128,1],honeydew:[240,255,240,1],hotpink:[255,105,180,1],indianred:[205,92,92,1],indigo:[75,0,130,1],ivory:[255,255,240,1],khaki:[240,230,140,1],lavender:[230,230,250,1],lavenderblush:[255,240,245,1],lawngreen:[124,252,0,1],lemonchiffon:[255,250,205,1],lightblue:[173,216,230,1],lightcoral:[240,128,128,1],lightcyan:[224,255,255,1],lightgoldenrodyellow:[250,250,210,1],lightgray:[211,211,211,1],lightgreen:[144,238,144,1],lightgrey:[211,211,211,1],lightpink:[255,182,193,1],lightsalmon:[255,160,122,1],lightseagreen:[32,178,170,1],lightskyblue:[135,206,250,1],lightslategray:[119,136,153,1],lightslategrey:[119,136,153,1],lightsteelblue:[176,196,222,1],lightyellow:[255,255,224,1],lime:[0,255,0,1],limegreen:[50,205,50,1],linen:[250,240,230,1],magenta:[255,0,255,1],maroon:[128,0,0,1],mediumaquamarine:[102,205,170,1],mediumblue:[0,0,205,1],mediumorchid:[186,85,211,1],mediumpurple:[147,112,219,1],mediumseagreen:[60,179,113,1],mediumslateblue:[123,104,238,1],mediumspringgreen:[0,250,154,1],mediumturquoise:[72,209,204,1],mediumvioletred:[199,21,133,1],midnightblue:[25,25,112,1],mintcream:[245,255,250,1],mistyrose:[255,228,225,1],moccasin:[255,228,181,1],navajowhite:[255,222,173,1],navy:[0,0,128,1],oldlace:[253,245,230,1],olive:[128,128,0,1],olivedrab:[107,142,35,1],orange:[255,165,0,1],orangered:[255,69,0,1],orchid:[218,112,214,1],palegoldenrod:[238,232,170,1],palegreen:[152,251,152,1],paleturquoise:[175,238,238,1],palevioletred:[219,112,147,1],papayawhip:[255,239,213,1],peachpuff:[255,218,185,1],peru:[205,133,63,1],pink:[255,192,203,1],plum:[221,160,221,1],powderblue:[176,224,230,1],purple:[128,0,128,1],red:[255,0,0,1],rosybrown:[188,143,143,1],royalblue:[65,105,225,1],saddlebrown:[139,69,19,1],salmon:[250,128,114,1],sandybrown:[244,164,96,1],seagreen:[46,139,87,1],seashell:[255,245,238,1],sienna:[160,82,45,1],silver:[192,192,192,1],skyblue:[135,206,235,1],slateblue:[106,90,205,1],slategray:[112,128,144,1],slategrey:[112,128,144,1],snow:[255,250,250,1],springgreen:[0,255,127,1],steelblue:[70,130,180,1],tan:[210,180,140,1],teal:[0,128,128,1],thistle:[216,191,216,1],tomato:[255,99,71,1],turquoise:[64,224,208,1],violet:[238,130,238,1],wheat:[245,222,179,1],white:[255,255,255,1],whitesmoke:[245,245,245,1],yellow:[255,255,0,1],yellowgreen:[154,205,50,1]});function ne(t){return(t=Math.round(t))<0?0:255<t?255:t}function ie(t){return t<0?0:1<t?1:t}function re(t){return t.length&&"%"===t.charAt(t.length-1)?ne(parseFloat(t)/100*255):ne(parseInt(t,10))}function oe(t){return t.length&&"%"===t.charAt(t.length-1)?ie(parseFloat(t)/100):ie(parseFloat(t))}function ae(t,e,n){return n<0?n+=1:1<n&&--n,6*n<1?t+(e-t)*n*6:2*n<1?e:3*n<2?t+(e-t)*(2/3-n)*6:t}function se(t,e,n,i,r){t[0]=e,t[1]=n,t[2]=i,t[3]=r}function le(t,e){return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t}var he=new Jt(20),ue=null;function ce(t,e){ue&&le(ue,e),ue=he.put(t,ue||e.slice())}function de(t,e){if(t){e=e||[];var n=he.get(t);if(n)return le(e,n);if((n=(t+="").replace(/ /g,"").toLowerCase())in ee)return le(e,ee[n]),ce(t,e),e;if("#"===n.charAt(0))return 4===n.length?0<=(i=parseInt(n.substr(1),16))&&i<=4095?(se(e,(3840&i)>>4|(3840&i)>>8,240&i|(240&i)>>4,15&i|(15&i)<<4,1),ce(t,e),e):void se(e,0,0,0,1):7===n.length?0<=(i=parseInt(n.substr(1),16))&&i<=16777215?(se(e,(16711680&i)>>16,(65280&i)>>8,255&i,1),ce(t,e),e):void se(e,0,0,0,1):void 0;var i=n.indexOf("("),r=n.indexOf(")");if(-1!==i&&r+1===n.length){var o=n.substr(0,i),a=n.substr(i+1,r-(i+1)).split(","),s=1;switch(o){case"rgba":if(4!==a.length)return void se(e,0,0,0,1);s=oe(a.pop());case"rgb":return 3!==a.length?void se(e,0,0,0,1):(se(e,re(a[0]),re(a[1]),re(a[2]),s),ce(t,e),e);case"hsla":return 4!==a.length?void se(e,0,0,0,1):(a[3]=oe(a[3]),fe(a,e),ce(t,e),e);case"hsl":return 3!==a.length?void se(e,0,0,0,1):(fe(a,e),ce(t,e),e);default:return}}se(e,0,0,0,1)}}function fe(t,e){var n=(parseFloat(t[0])%360+360)%360/360,i=oe(t[1]),r=oe(t[2]);se(e=e||[],ne(255*ae(r=2*r-(i=r<=.5?r*(i+1):r+i-r*i),i,n+1/3)),ne(255*ae(r,i,n)),ne(255*ae(r,i,n-1/3)),1),4===t.length&&(e[3]=t[3])}function pe(t,e){var n;if(t&&t.length)return n=t[0]+","+t[1]+","+t[2],"rgba"!==e&&"hsva"!==e&&"hsla"!==e||(n+=","+t[3]),e+"("+n+")"}var ge=Array.prototype.slice;function me(t,e){return t[e]}function ye(t,e,n){t[e]=n}function ve(t,e,n){return(e-t)*n+t}function _e(t,e,n,i,r){var o=t.length;if(1===r)for(var a=0;a<o;a++)i[a]=ve(t[a],e[a],n);else{var s=o&&t[0].length;for(a=0;a<o;a++)for(var l=0;l<s;l++)i[a][l]=ve(t[a][l],e[a][l],n)}}function xe(t,e,n){var i=t.length,r=e.length;if(i!==r)if(r<i)t.length=r;else for(var o=i;o<r;o++)t.push(1===n?e[o]:ge.call(e[o]));var a=t[0]&&t[0].length;for(o=0;o<t.length;o++)if(1===n)isNaN(t[o])&&(t[o]=e[o]);else for(var s=0;s<a;s++)isNaN(t[o][s])&&(t[o][s]=e[o][s])}function we(t,e,n,i,r,o,a,s,l){var h=t.length;if(1===l)for(var u=0;u<h;u++)s[u]=be(t[u],e[u],n[u],i[u],r,o,a);else{var c=t[0].length;for(u=0;u<h;u++)for(var d=0;d<c;d++)s[u][d]=be(t[u][d],e[u][d],n[u][d],i[u][d],r,o,a)}}function be(t,e,n,i,r,o,a){return(2*(e-n)+(t=.5*(n-t))+(i=.5*(i-e)))*a+(-3*(e-n)-2*t-i)*o+t*r+e}function Me(t){return t[0]=Math.floor(t[0]),t[1]=Math.floor(t[1]),t[2]=Math.floor(t[2]),"rgba("+t.join(",")+")"}function Se(t,e,n,i,r,o){var a=t._getter,s=t._setter,l="spline"===e,h=i.length;if(h){for(var u,c=T(i[0].value),d=!1,f=!1,p=c?T((O=(O=i)[O.length-1].value)&&O[0])?2:1:0,g=(i.sort((function(t,e){return t.time-e.time})),u=i[h-1].time,[]),m=[],y=i[0].value,v=!0,_=0;_<h;_++){g.push(i[_].time/u);var x,w=i[_].value;c&&function(t,e,n){if(t===e)return 1;var i=t.length;if(i===e.length){if(1===n){for(var r=0;r<i;r++)if(t[r]!==e[r])return}else{var o=t[0].length;for(r=0;r<i;r++)for(var a=0;a<o;a++)if(t[r][a]!==e[r][a])return}return 1}}(w,y,p)||!c&&w===y||(v=!1),"string"==typeof(y=w)&&((x=de(w))?(w=x,d=!0):f=!0),m.push(w)}if(o||!v){var b=m[h-1];for(_=0;_<h-1;_++)c?xe(m[_],b,p):!isNaN(m[_])||isNaN(b)||f||d||(m[_]=b);c&&xe(a(t._target,r),b,p);var M,S,C,k,I,D,A=0,L=0,O=(d&&(D=[0,0,0,0]),new Kt({target:t._target,life:u,loop:t._loop,delay:t._delay,onframe:function(t,e){var n;if(e<0)n=0;else if(e<L){for(n=Math.min(A+1,h-1);0<=n&&!(g[n]<=e);n--);n=Math.min(n,h-2)}else{for(n=A;n<h&&!(e<g[n]);n++);n=Math.min(n-1,h-2)}L=e;var i,o=g[(A=n)+1]-g[n];if(0!=o)if(M=(e-g[n])/o,l)if(C=m[n],S=m[0===n?n:n-1],k=m[h-2<n?h-1:n+1],I=m[h-3<n?h-1:n+2],c)we(S,C,k,I,M,M*M,M*M*M,a(t,r),p);else{if(d)i=we(S,C,k,I,M,M*M,M*M*M,D,1),i=Me(D);else{if(f)return.5<M?k:C;i=be(S,C,k,I,M,M*M,M*M*M)}s(t,r,i)}else if(c)_e(m[n],m[n+1],M,a(t,r),p);else{if(d)_e(m[n],m[n+1],M,D,1),i=Me(D);else{if(f)return.5<M?m[n+1]:m[n];i=ve(m[n],m[n+1],M)}s(t,r,i)}},ondestroy:n}));return e&&"spline"!==e&&(O.easing=e),O}}}function Ce(t,e,n,i){this._tracks={},this._target=t,this._loop=e||!1,this._getter=n||me,this._setter=i||ye,this._clipCount=0,this._delay=0,this._doneList=[],this._onframeList=[],this._clipList=[]}function Te(){this.animators=[]}Ce.prototype={when:function(t,e){var n,i=this._tracks;for(n in e)if(e.hasOwnProperty(n)){if(!i[n]){i[n]=[];var r=this._getter(this._target,n);if(null==r)continue;0!==t&&i[n].push({time:0,value:function(t){if(T(t)){var e=t.length;if(T(t[0])){for(var n=[],i=0;i<e;i++)n.push(ge.call(t[i]));return n}return ge.call(t)}return t}(r)})}i[n].push({time:t,value:e[n]})}return this},during:function(t){return this._onframeList.push(t),this},pause:function(){for(var t=0;t<this._clipList.length;t++)this._clipList[t].pause();this._paused=!0},resume:function(){for(var t=0;t<this._clipList.length;t++)this._clipList[t].resume();this._paused=!1},isPaused:function(){return!!this._paused},_doneCallback:function(){this._tracks={},this._clipList.length=0;for(var t=this._doneList,e=t.length,n=0;n<e;n++)t[n].call(this)},start:function(t,e){function n(){--l||s._doneCallback()}var i,r,o,a,s=this,l=0;for(r in this._tracks)this._tracks.hasOwnProperty(r)&&(o=Se(this,t,n,this._tracks[r],r,e))&&(this._clipList.push(o),l++,this.animation&&this.animation.addClip(o),i=o);return i&&(a=i.onframe,i.onframe=function(t,e){a(t,e);for(var n=0;n<s._onframeList.length;n++)s._onframeList[n](t,e)}),l||this._doneCallback(),this},stop:function(t){for(var e=this._clipList,n=this.animation,i=0;i<e.length;i++){var r=e[i];t&&r.onframe(this._target,1),n&&n.removeClip(r)}e.length=0},delay:function(t){return this._delay=t,this},done:function(t){return t&&this._doneList.push(t),this},getClips:function(){return this._clipList}},u=1;var ke=u="undefined"!=typeof window?Math.max(window.devicePixelRatio||1,1):u;function Ie(t,e,n,i,r,o,a,s){E(i)?(o=r,r=i,i=0):P(r)?(o=r,r="linear",i=0):P(i)?(o=i,i=0):n=P(n)?(o=n,500):n||500,t.stopAnimation(),function t(e,n,i,r,o,a,s){var l={},h=0;for(var u in r)r.hasOwnProperty(u)&&(null!=i[u]?z(r[u])&&!T(r[u])?t(e,n?n+"."+u:u,i[u],r[u],o,a,s):(s?(l[u]=i[u],De(e,n,u,r[u])):l[u]=r[u],h++):null==r[u]||s||De(e,n,u,r[u]));0<h&&e.animate(n,!1).when(null==o?500:o,l).delay(a||0)}(t,"",t,e,n,i,s);var l=t.animators.slice(),h=l.length;function u(){--h||o&&o()}h||o&&o();for(var c=0;c<l.length;c++)l[c].done(u).start(r,a)}function De(t,e,n,i){var r;e?((r={})[e]={},r[e][n]=i,t.attr(r)):t.attr(n,i)}function Ae(t){qt.call(this,t),ft.call(this,t),Te.call(this,t),this.id=t.id||n++}Ae.prototype={type:"element",name:"",__zr:null,ignore:!(Te.prototype={constructor:Te,animate:function(t,e){var n,i,r,o=!1,a=this,s=this.__zr;if(t){for(var l=t.split("."),h=a,u=(o="shape"===l[0],0),c=l.length;u<c;u++)h=h&&h[l[u]];h&&(n=h)}else n=a;if(n)return i=a.animators,(r=new Ce(n,e)).during((function(t){a.dirty(o)})).done((function(){i.splice(M(i,r),1)})),i.push(r),s&&s.animation.addAnimator(r),r;a.id},stopAnimation:function(t){for(var e=this.animators,n=e.length,i=0;i<n;i++)e[i].stop(t);return e.length=0,this},animateTo:function(t,e,n,i,r,o){Ie(this,t,e,n,i,r,o)},animateFrom:function(t,e,n,i,r,o){Ie(this,t,e,n,i,r,o,!0)}}),clipPath:null,isGroup:!1,drift:function(t,e){switch(this.draggable){case"horizontal":e=0;break;case"vertical":t=0}var n=this.transform;(n=n||(this.transform=[1,0,0,1,0,0]))[4]+=t,n[5]+=e,this.decomposeTransform(),this.dirty(!1)},beforeUpdate:function(){},afterUpdate:function(){},update:function(){this.updateTransform()},traverse:function(t,e){},attrKV:function(t,e){var n;"position"===t||"scale"===t||"origin"===t?e&&((n=(n=this[t])||(this[t]=[]))[0]=e[0],n[1]=e[1]):this[t]=e},hide:function(){this.ignore=!0,this.__zr&&this.__zr.refresh()},show:function(){this.ignore=!1,this.__zr&&this.__zr.refresh()},attr:function(t,e){if("string"==typeof t)this.attrKV(t,e);else if(z(t))for(var n in t)t.hasOwnProperty(n)&&this.attrKV(n,t[n]);return this.dirty(!1),this},setClipPath:function(t){var e=this.__zr;e&&t.addSelfToZr(e),this.clipPath&&this.clipPath!==t&&this.removeClipPath(),(this.clipPath=t).__zr=e,(t.__clipTarget=this).dirty(!1)},removeClipPath:function(){var t=this.clipPath;t&&(t.__zr&&t.removeSelfFromZr(t.__zr),t.__zr=null,t.__clipTarget=null,this.clipPath=null,this.dirty(!1))},addSelfToZr:function(t){this.__zr=t;var e=this.animators;if(e)for(var n=0;n<e.length;n++)t.animation.addAnimator(e[n]);this.clipPath&&this.clipPath.addSelfToZr(t)},removeSelfFromZr:function(t){this.__zr=null;var e=this.animators;if(e)for(var n=0;n<e.length;n++)t.animation.removeAnimator(e[n]);this.clipPath&&this.clipPath.removeSelfFromZr(t)}},C(Ae,Te),C(Ae,qt),C(Ae,ft);var Le,Oe,Pe,Ee,ze=lt,Re=Math.min,Ne=Math.max;function Be(t,e,n,i){n<0&&(t+=n,n=-n),i<0&&(e+=i,i=-i),this.x=t,this.y=e,this.width=n,this.height=i}function Fe(t){for(var e in Ae.call(this,t=t||{}),t)t.hasOwnProperty(e)&&(this[e]=t[e]);this._children=[],this.__storage=null,this.__dirty=!0}function Ve(t,e,n,i){var r=e+1;if(r===n)return 1;if(i(t[r++],t[e])<0){for(;r<n&&i(t[r],t[r-1])<0;)r++;var o=t,a=e,s=r;for(s--;a<s;){var l=o[a];o[a++]=o[s],o[s--]=l}}else for(;r<n&&0<=i(t[r],t[r-1]);)r++;return r-e}function He(t,e,n,i,r){for(i===e&&i++;i<n;i++){for(var o,a=t[i],s=e,l=i;s<l;)r(a,t[o=s+l>>>1])<0?l=o:s=1+o;var h=i-s;switch(h){case 3:t[s+3]=t[s+2];case 2:t[s+2]=t[s+1];case 1:t[s+1]=t[s];break;default:for(;0<h;)t[s+h]=t[s+h-1],h--}t[s]=a}}function We(t,e,n,i,r,o){var a=0,s=0,l=1;if(0<o(t,e[n+r])){for(s=i-r;l<s&&0<o(t,e[n+r+l]);)(l=1+((a=l)<<1))<=0&&(l=s);s<l&&(l=s),a+=r,l+=r}else{for(s=r+1;l<s&&o(t,e[n+r-l])<=0;)(l=1+((a=l)<<1))<=0&&(l=s);i=a,a=r-(l=s<l?s:l),l=r-i}for(a++;a<l;){var h=a+(l-a>>>1);0<o(t,e[n+h])?a=h+1:l=h}return l}function Ge(t,e,n,i,r,o){var a=0,s=0,l=1;if(o(t,e[n+r])<0){for(s=r+1;l<s&&o(t,e[n+r-l])<0;)(l=1+((a=l)<<1))<=0&&(l=s);var h=a;a=r-(l=s<l?s:l),l=r-h}else{for(s=i-r;l<s&&0<=o(t,e[n+r+l]);)(l=1+((a=l)<<1))<=0&&(l=s);s<l&&(l=s),a+=r,l+=r}for(a++;a<l;){var u=a+(l-a>>>1);o(t,e[n+u])<0?l=u:a=u+1}return l}function Xe(t,e){var n,i,r=7,o=0,a=(t.length,[]);function s(s){var l=n[s],h=i[s],u=n[s+1],c=i[s+1];if(i[s]=h+c,s===o-3&&(n[s+1]=n[s+2],i[s+1]=i[s+2]),o--,l+=s=Ge(t[u],t,l,h,0,e),0!=(h-=s)&&0!==(c=We(t[l+h-1],t,u,c,c-1,e)))if(h<=c){var d=l,f=h,p=(s=u,c),g=0;for(g=0;g<f;g++)a[g]=t[d+g];var m=0,y=s,v=d;if(t[v++]=t[y++],0==--p)for(g=0;g<f;g++)t[v+g]=a[m+g];else if(1===f){for(g=0;g<p;g++)t[v+g]=t[y+g];t[v+p]=a[m]}else{for(var _,x,w,b=r;;){x=_=0,w=!1;do{if(e(t[y],a[m])<0){if(t[v++]=t[y++],x++,(_=0)==--p){w=!0;break}}else if(t[v++]=a[m++],_++,x=0,1==--f){w=!0;break}}while((_|x)<b);if(w)break;do{if(0!==(_=Ge(t[y],a,m,f,0,e))){for(g=0;g<_;g++)t[v+g]=a[m+g];if(v+=_,m+=_,(f-=_)<=1){w=!0;break}}if(t[v++]=t[y++],0==--p){w=!0;break}if(0!==(x=We(a[m],t,y,p,0,e))){for(g=0;g<x;g++)t[v+g]=t[y+g];if(v+=x,y+=x,0==(p-=x)){w=!0;break}}if(t[v++]=a[m++],1==--f){w=!0;break}}while(b--,7<=_||7<=x);if(w)break;b<0&&(b=0),b+=2}if((r=b)<1&&(r=1),1===f){for(g=0;g<p;g++)t[v+g]=t[y+g];t[v+p]=a[m]}else{if(0===f)throw new Error;for(g=0;g<f;g++)t[v+g]=a[m+g]}}}else{var M=l,S=h,C=u,T=c,k=0;for(k=0;k<T;k++)a[k]=t[C+k];var I=M+S-1,D=T-1,A=C+T-1,L=0,O=0;if(t[A--]=t[I--],0==--S)for(L=A-(T-1),k=0;k<T;k++)t[L+k]=a[k];else if(1===T){for(O=1+(A-=S),L=1+(I-=S),k=S-1;0<=k;k--)t[O+k]=t[L+k];t[A]=a[D]}else{for(var P=r;;){var E=0,z=0,R=!1;do{if(e(a[D],t[I])<0){if(t[A--]=t[I--],E++,(z=0)==--S){R=!0;break}}else if(t[A--]=a[D--],z++,E=0,1==--T){R=!0;break}}while((E|z)<P);if(R)break;do{if(0!=(E=S-Ge(a[D],t,M,S,S-1,e))){for(S-=E,O=1+(A-=E),L=1+(I-=E),k=E-1;0<=k;k--)t[O+k]=t[L+k];if(0===S){R=!0;break}}if(t[A--]=a[D--],1==--T){R=!0;break}if(0!=(z=T-We(t[I],a,0,T,T-1,e))){for(T-=z,O=1+(A-=z),L=1+(D-=z),k=0;k<z;k++)t[O+k]=a[L+k];if(T<=1){R=!0;break}}if(t[A--]=t[I--],0==--S){R=!0;break}}while(P--,7<=E||7<=z);if(R)break;P<0&&(P=0),P+=2}if((r=P)<1&&(r=1),1===T){for(O=1+(A-=S),L=1+(I-=S),k=S-1;0<=k;k--)t[O+k]=t[L+k];t[A]=a[D]}else{if(0===T)throw new Error;for(L=A-(T-1),k=0;k<T;k++)t[L+k]=a[k]}}}}n=[],i=[],this.mergeRuns=function(){for(;1<o;){var t=o-2;if(1<=t&&i[t-1]<=i[t]+i[t+1]||2<=t&&i[t-2]<=i[t]+i[t-1])i[t-1]<i[t+1]&&t--;else if(i[t]>i[t+1])break;s(t)}},this.forceMergeRuns=function(){for(;1<o;){var t=o-2;0<t&&i[t-1]<i[t+1]&&t--,s(t)}},this.pushRun=function(t,e){n[o]=t,i[o]=e,o+=1}}function Ue(t,e,n,i){var r=(i=i||t.length)-(n=n||0);if(!(r<2)){var o=0;if(r<32)He(t,n,i,n+(o=Ve(t,n,i,e)),e);else{var a,s=new Xe(t,e),l=function(t){for(var e=0;32<=t;)e|=1&t,t>>=1;return t+e}(r);do{}while((o=Ve(t,n,i,e))<l&&(He(t,n,n+(a=l<(a=r)?l:r),n+o,e),o=a),s.pushRun(n,o),s.mergeRuns(),n+=o,0!=(r-=o));s.forceMergeRuns()}}}function qe(t,e){return t.zlevel===e.zlevel?t.z===e.z?t.z2-e.z2:t.z-e.z:t.zlevel-e.zlevel}function Ye(){this._roots=[],this._displayList=[],this._displayListLen=0}Be.prototype={constructor:Be,union:function(t){var e=Re(t.x,this.x),n=Re(t.y,this.y);this.width=Ne(t.x+t.width,this.x+this.width)-e,this.height=Ne(t.y+t.height,this.y+this.height)-n,this.x=e,this.y=n},applyTransform:(Le=[],Oe=[],Pe=[],Ee=[],function(t){var e;t&&(Le[0]=Pe[0]=this.x,Le[1]=Ee[1]=this.y,Oe[0]=Ee[0]=this.x+this.width,Oe[1]=Pe[1]=this.y+this.height,ze(Le,Le,t),ze(Oe,Oe,t),ze(Pe,Pe,t),ze(Ee,Ee,t),this.x=Re(Le[0],Oe[0],Pe[0],Ee[0]),this.y=Re(Le[1],Oe[1],Pe[1],Ee[1]),t=Ne(Le[0],Oe[0],Pe[0],Ee[0]),e=Ne(Le[1],Oe[1],Pe[1],Ee[1]),this.width=t-this.x,this.height=e-this.y)}),calculateTransform:function(t){var e=t.width/this.width,n=t.height/this.height,i=Bt();return Ht(i,i,[-this.x,-this.y]),Gt(i,i,[e,n]),Ht(i,i,[t.x,t.y]),i},intersect:function(t){if(!t)return!1;t instanceof Be||(t=Be.create(t));var e=this,n=e.x,i=e.x+e.width,r=e.y,o=(e=e.y+e.height,t.x),a=t.x+t.width,s=t.y;return t=t.y+t.height,!(i<o||a<n||e<s||t<r)},contain:function(t,e){var n=this;return t>=n.x&&t<=n.x+n.width&&e>=n.y&&e<=n.y+n.height},clone:function(){return new Be(this.x,this.y,this.width,this.height)},copy:function(t){this.x=t.x,this.y=t.y,this.width=t.width,this.height=t.height},plain:function(){return{x:this.x,y:this.y,width:this.width,height:this.height}}},Fe.prototype={constructor:Fe,isGroup:!0,type:"group",silent:!(Be.create=function(t){return new Be(t.x,t.y,t.width,t.height)}),children:function(){return this._children.slice()},childAt:function(t){return this._children[t]},childOfName:function(t){for(var e=this._children,n=0;n<e.length;n++)if(e[n].name===t)return e[n]},childCount:function(){return this._children.length},add:function(t){return t&&t!==this&&t.parent!==this&&(this._children.push(t),this._doAdd(t)),this},addBefore:function(t,e){var n;return t&&t!==this&&t.parent!==this&&e&&e.parent===this&&0<=(e=(n=this._children).indexOf(e))&&(n.splice(e,0,t),this._doAdd(t)),this},_doAdd:function(t){t.parent&&t.parent.remove(t);var e=(t.parent=this).__storage,n=this.__zr;e&&e!==t.__storage&&(e.addToStorage(t),t instanceof Fe)&&t.addChildrenToStorage(e),n&&n.refresh()},remove:function(t){var e=this.__zr,n=this.__storage,i=this._children,r=M(i,t);return r<0||(i.splice(r,1),t.parent=null,n&&(n.delFromStorage(t),t instanceof Fe)&&t.delChildrenFromStorage(n),e&&e.refresh()),this},removeAll:function(){for(var t,e=this._children,n=this.__storage,i=0;i<e.length;i++)t=e[i],n&&(n.delFromStorage(t),t instanceof Fe)&&t.delChildrenFromStorage(n),t.parent=null;return e.length=0,this},eachChild:function(t,e){for(var n=this._children,i=0;i<n.length;i++){var r=n[i];t.call(e,r,i)}return this},traverse:function(t,e){for(var n=0;n<this._children.length;n++){var i=this._children[n];t.call(e,i),"group"===i.type&&i.traverse(t,e)}return this},addChildrenToStorage:function(t){for(var e=0;e<this._children.length;e++){var n=this._children[e];t.addToStorage(n),n instanceof Fe&&n.addChildrenToStorage(t)}},delChildrenFromStorage:function(t){for(var e=0;e<this._children.length;e++){var n=this._children[e];t.delFromStorage(n),n instanceof Fe&&n.delChildrenFromStorage(t)}},dirty:function(){return this.__dirty=!0,this.__zr&&this.__zr.refresh(),this},getBoundingRect:function(t){for(var e=null,n=new Be(0,0,0,0),i=t||this._children,r=[],o=0;o<i.length;o++){var a,s=i[o];s.ignore||s.invisible||(a=s.getBoundingRect(),(s=s.getLocalTransform(r))?(n.copy(a),n.applyTransform(s),(e=e||n.clone()).union(n)):(e=e||a.clone()).union(a))}return e||n}},S(Fe,Ae);var je={shadowBlur:1,shadowOffsetX:1,shadowOffsetY:1,textShadowBlur:1,textShadowOffsetX:1,textShadowOffsetY:1,textBoxShadowBlur:1,textBoxShadowOffsetX:1,textBoxShadowOffsetY:1};function Ze(t,e,n){return je.hasOwnProperty(e)?n*t.dpr:n}function $e(t){this.extendFrom(t,!1)}var Ke=0,Qe=1,Je=2,tn=[["shadowBlur",0],["shadowOffsetX",0],["shadowOffsetY",0],["shadowColor","#000"],["lineCap","butt"],["lineJoin","miter"],["miterLimit",10]];function en(t,e,n){var i=null==e.x?0:e.x,r=null==e.x2?1:e.x2,o=null==e.y?0:e.y,a=null==e.y2?0:e.y2;return e.global||(i=i*n.width+n.x,r=r*n.width+n.x,o=o*n.height+n.y,a=a*n.height+n.y),i=isNaN(i)?0:i,r=isNaN(r)?1:r,o=isNaN(o)?0:o,a=isNaN(a)?0:a,t.createLinearGradient(i,o,r,a)}function nn(t,e,n){var i=n.width,r=n.height,o=Math.min(i,r),a=null==e.x?.5:e.x,s=null==e.y?.5:e.y,l=null==e.r?.5:e.r;return e.global||(a=a*i+n.x,s=s*r+n.y,l*=o),t.createRadialGradient(a,s,0,a,s,l)}for(var rn=$e.prototype={constructor:$e,fill:"#000",stroke:null,opacity:1,fillOpacity:null,strokeOpacity:null,lineDash:null,lineDashOffset:0,shadowBlur:0,shadowOffsetX:0,shadowOffsetY:0,lineWidth:1,strokeNoScale:!(Ye.prototype={constructor:Ye,traverse:function(t,e){for(var n=0;n<this._roots.length;n++)this._roots[n].traverse(t,e)},getDisplayList:function(t,e){return e=e||!1,t&&this.updateDisplayList(e),this._displayList},updateDisplayList:function(t){this._displayListLen=0;for(var e=this._roots,n=this._displayList,i=0,r=e.length;i<r;i++)this._updateAndAddDisplayable(e[i],null,t);n.length=this._displayListLen,o.canvasSupported&&Ue(n,qe)},_updateAndAddDisplayable:function(t,e,n){if(!t.ignore||n){t.beforeUpdate(),t.__dirty&&t.update(),t.afterUpdate();var i=t.clipPath;if(i){e=e?e.slice():[];for(var r=i,o=t;r;)r.parent=o,r.updateTransform(),e.push(r),r=(o=r).clipPath}if(t.isGroup){for(var a=t._children,s=0;s<a.length;s++){var l=a[s];t.__dirty&&(l.__dirty=!0),this._updateAndAddDisplayable(l,e,n)}t.__dirty=!1}else t.__clipPaths=e,this._displayList[this._displayListLen++]=t}},addRoot:function(t){t.__storage!==this&&(t instanceof Fe&&t.addChildrenToStorage(this),this.addToStorage(t),this._roots.push(t))},delRoot:function(t){if(null==t){for(var e=0;e<this._roots.length;e++){var n=this._roots[e];n instanceof Fe&&n.delChildrenFromStorage(this)}this._roots=[],this._displayList=[],this._displayListLen=0}else if(t instanceof Array){e=0;for(var i=t.length;e<i;e++)this.delRoot(t[e])}else{var r=M(this._roots,t);0<=r&&(this.delFromStorage(t),this._roots.splice(r,1),t instanceof Fe)&&t.delChildrenFromStorage(this)}},addToStorage:function(t){return t&&(t.__storage=this,t.dirty(!1)),this},delFromStorage:function(t){return t&&(t.__storage=null),this},dispose:function(){this._renderList=this._roots=null},displayableSortFunc:qe}),text:null,font:null,textFont:null,fontStyle:null,fontWeight:null,fontSize:null,fontFamily:null,textTag:null,textFill:"#000",textStroke:null,textWidth:null,textHeight:null,textStrokeWidth:0,textLineHeight:null,textPosition:"inside",textRect:null,textOffset:null,textAlign:null,textVerticalAlign:null,textDistance:5,textShadowColor:"transparent",textShadowBlur:0,textShadowOffsetX:0,textShadowOffsetY:0,textBoxShadowColor:"transparent",textBoxShadowBlur:0,textBoxShadowOffsetX:0,textBoxShadowOffsetY:0,transformText:!1,textRotation:0,textOrigin:null,textBackgroundColor:null,textBorderColor:null,textBorderWidth:0,textBorderRadius:0,textPadding:null,rich:null,truncate:null,blend:null,bind:function(t,e,n){var i=this,r=n&&n.style,o=!r||t.__attrCachedBy!==Qe;t.__attrCachedBy=Qe;for(var a=0;a<tn.length;a++){var s=tn[a],l=s[0];!o&&i[l]===r[l]||(t[l]=Ze(t,l,i[l]||s[1]))}!o&&i.fill===r.fill||(t.fillStyle=i.fill),!o&&i.stroke===r.stroke||(t.strokeStyle=i.stroke),!o&&i.opacity===r.opacity||(t.globalAlpha=null==i.opacity?1:i.opacity),!o&&i.blend===r.blend||(t.globalCompositeOperation=i.blend||"source-over"),this.hasStroke()&&(n=i.lineWidth,t.lineWidth=n/(this.strokeNoScale&&e&&e.getLineScale?e.getLineScale():1))},hasFill:function(){var t=this.fill;return null!=t&&"none"!==t},hasStroke:function(){var t=this.stroke;return null!=t&&"none"!==t&&0<this.lineWidth},extendFrom:function(t,e){if(t)for(var n in t)!t.hasOwnProperty(n)||!0!==e&&(!1===e?this.hasOwnProperty(n):null==t[n])||(this[n]=t[n])},set:function(t,e){"string"==typeof t?this[t]=e:this.extendFrom(t,!0)},clone:function(){var t=new this.constructor;return t.extendFrom(this,!0),t},getGradient:function(t,e,n){for(var i=("radial"===e.type?nn:en)(t,e,n),r=e.colorStops,o=0;o<r.length;o++)i.addColorStop(r[o].offset,r[o].color);return i}},on=0;on<tn.length;on++){var an=tn[on];an[0]in rn||(rn[an[0]]=an[1])}function sn(t,e){this.image=t,this.repeat=e,this.type="pattern"}function ln(){return!1}function hn(t,e,n){var i=b(),r=e.getWidth(),o=(e=e.getHeight(),i.style);return o&&(o.position="absolute",o.left=0,o.top=0,o.width=r+"px",o.height=e+"px",i.setAttribute("data-zr-dom-id",t)),i.width=r*n,i.height=e*n,i}function un(t,e,n){var i;n=n||ke,"string"==typeof t?i=hn(t,e,n):z(t)&&(t=(i=t).id),this.id=t,(t=(this.dom=i).style)&&(i.onselectstart=ln,t["-webkit-user-select"]="none",t["user-select"]="none",t["-webkit-touch-callout"]="none",t["-webkit-tap-highlight-color"]="rgba(0,0,0,0)",t.padding=0,t.margin=0,t["border-width"]=0),this.domBack=null,this.ctxBack=null,this.painter=e,this.config=null,this.clearColor=0,this.motionBlur=!1,this.lastFrameAlpha=.7,this.dpr=n}$e.getGradient=rn.getGradient,un.prototype={constructor:un,__dirty:!0,__used:!(sn.prototype.getCanvasPattern=function(t){return t.createPattern(this.image,this.repeat||"repeat")}),__drawIndex:0,__startIndex:0,__endIndex:0,incremental:!1,getElementCount:function(){return this.__endIndex-this.__startIndex},initContext:function(){this.ctx=this.dom.getContext("2d"),this.ctx.dpr=this.dpr},createBackBuffer:function(){var t=this.dpr;this.domBack=hn("back-"+this.id,this.painter,t),this.ctxBack=this.domBack.getContext("2d"),1!==t&&this.ctxBack.scale(t,t)},resize:function(t,e){var n=this.dpr,i=this.dom,r=i.style,o=this.domBack;r&&(r.width=t+"px",r.height=e+"px"),i.width=t*n,i.height=e*n,o&&(o.width=t*n,o.height=e*n,1!==n)&&this.ctxBack.scale(n,n)},clear:function(t,e){var n,i=this.dom,r=this.ctx,o=i.width,a=i.height,s=(e=e||this.clearColor,t=this.motionBlur&&!t,this.lastFrameAlpha),l=this.dpr;t&&(this.domBack||this.createBackBuffer(),this.ctxBack.globalCompositeOperation="copy",this.ctxBack.drawImage(i,0,0,o/l,a/l)),r.clearRect(0,0,o,a),e&&"transparent"!==e&&(e.colorStops?(n=e.__canvasGradient||$e.getGradient(r,e,{x:0,y:0,width:o,height:a}),e.__canvasGradient=n):e.image&&(n=sn.prototype.getCanvasPattern.call(e,r)),r.save(),r.fillStyle=n||e,r.fillRect(0,0,o,a),r.restore()),t&&(i=this.domBack,r.save(),r.globalAlpha=s,r.drawImage(i,0,0,o,a),r.restore())}};var cn="undefined"!=typeof window&&(window.requestAnimationFrame&&window.requestAnimationFrame.bind(window)||window.msRequestAnimationFrame&&window.msRequestAnimationFrame.bind(window)||window.mozRequestAnimationFrame||window.webkitRequestAnimationFrame)||function(t){setTimeout(t,16)},dn=new Jt(50);function fn(t,e,n,i,r){return t?"string"==typeof t?(e&&e.__zrImageSrc===t||!n||(n={hostEl:n,cb:i,cbPayload:r},(i=dn.get(t))?gn(e=i.image)||i.pending.push(n):((e=new Image).onload=e.onerror=pn,dn.put(t,e.__cachedImgObj={image:e,pending:[n]}),e.src=e.__zrImageSrc=t)),e):t:e}function pn(){var t=this.__cachedImgObj;this.onload=this.onerror=this.__cachedImgObj=null;for(var e=0;e<t.pending.length;e++){var n=t.pending[e],i=n.cb;i&&i(this,n.cbPayload),n.hostEl.dirty()}t.pending.length=0}function gn(t){return t&&t.width&&t.height}var mn={},yn=0,vn=/\{([a-zA-Z0-9_]+)\|([^}]*)\}/g,_n="12px sans-serif",xn={};function wn(t,e){var n=t+":"+(e=e||_n);if(mn[n])return mn[n];for(var i,r,o=(t+"").split("\n"),a=0,s=0,l=o.length;s<l;s++)a=Math.max((i=o[s],r=e,xn.measureText(i,r)).width,a);return 5e3<yn&&(yn=0,mn={}),yn++,mn[n]=a}function bn(t,e,n,i,r,o,a,s){var l,h,u,c,d,f;return a?(l=i,a=(u=Ln(u=t,{rich:a=a,truncate:f=s,font:h=e,textAlign:c=n,textPadding:d=r,textLineHeight:o})).outerWidth,f=u.outerHeight,new Be(h=Mn(0,a,c),d=Sn(0,f,l),a,f)):(u=n,c=i,a=An(l=t,h=e,d=r,a=o,f=s),f=wn(l,h),d&&(f+=d[1]+d[3]),l=a.outerHeight,(u=new Be(h=Mn(0,f,u),d=Sn(0,l,c),f,l)).lineHeight=a.lineHeight,u)}function Mn(t,e,n){return"right"===n?t-=e:"center"===n&&(t-=e/2),t}function Sn(t,e,n){return"middle"===n?t-=e/2:"bottom"===n&&(t-=e),t}function Cn(t,e,n){var i=e.textPosition,r=e.textDistance,o=n.x,a=n.y,s=(r=r||0,n.height),l=n.width,h=s/2,u="left",c="top";switch(i){case"left":o-=r,a+=h,u="right",c="middle";break;case"right":o+=r+l,a+=h,c="middle";break;case"top":o+=l/2,a-=r,u="center",c="bottom";break;case"bottom":o+=l/2,a+=s+r,u="center";break;case"inside":o+=l/2,a+=h,u="center",c="middle";break;case"insideLeft":o+=r,a+=h,c="middle";break;case"insideRight":o+=l-r,a+=h,u="right",c="middle";break;case"insideTop":o+=l/2,a+=r,u="center";break;case"insideBottom":o+=l/2,a+=s-r,u="center",c="bottom";break;case"insideTopLeft":o+=r,a+=r;break;case"insideTopRight":o+=l-r,a+=r,u="right";break;case"insideBottomLeft":o+=r,a+=s-r,c="bottom";break;case"insideBottomRight":o+=l-r,a+=s-r,u="right",c="bottom"}return(t=t||{}).x=o,t.y=a,t.textAlign=u,t.textVerticalAlign=c,t}function Tn(t,e,n,i,r){if(!e)return"";var o=(t+"").split("\n");r=kn(e,n,i,r);for(var a=0,s=o.length;a<s;a++)o[a]=In(o[a],r);return o.join("\n")}function kn(t,e,n,i){(i=_({},i)).font=e,n=H(n,"...");for(var r=(i.maxIterations=H(i.maxIterations,2),i.minChar=H(i.minChar,0)),o=(i.cnCharWidth=wn("国",e),i.ascCharWidth=wn("a",e)),a=(i.placeholder=H(i.placeholder,""),t=Math.max(0,t-1)),s=0;s<r&&o<=a;s++)a-=o;return a<(e=wn(n,e))&&(n="",e=0),a=t-e,i.ellipsis=n,i.ellipsisWidth=e,i.contentWidth=a,i.containerWidth=t,i}function In(t,e){var n=e.containerWidth,i=e.font,r=e.contentWidth;if(!n)return"";var o=wn(t,i);if(!(o<=n)){for(var a=0;;a++){if(o<=r||a>=e.maxIterations){t+=e.ellipsis;break}var s=0===a?function(t,e,n,i){for(var r=0,o=0,a=t.length;o<a&&r<e;o++){var s=t.charCodeAt(o);r+=0<=s&&s<=127?n:i}return o}(t,r,e.ascCharWidth,e.cnCharWidth):0<o?Math.floor(t.length*r/o):0;o=wn(t=t.substr(0,s),i)}""===t&&(t=e.placeholder)}return t}function Dn(t){return wn("国",t)}function An(t,e,n,i,r){null!=t&&(t+=""),i=H(i,Dn(e));var o=t?t.split("\n"):[],a=o.length*i,s=a,l=!0;if(n&&(s+=n[0]+n[2]),t&&r){l=!1;var h=r.outerHeight,u=r.outerWidth;if(null!=h&&h<s)t="",o=[];else if(null!=u)for(var c=kn(u-(n?n[1]+n[3]:0),e,r.ellipsis,{minChar:r.minChar,placeholder:r.placeholder}),d=0,f=o.length;d<f;d++)o[d]=In(o[d],c)}return{lines:o,height:a,outerHeight:s,lineHeight:i,canCacheByTextString:l}}function Ln(t,e){var n={lines:[],width:0,height:0};if(null!=t&&(t+=""),t){for(var i,r=vn.lastIndex=0;null!=(i=vn.exec(t));){var o=i.index;r<o&&On(n,t.substring(r,o)),On(n,i[2],i[1]),r=vn.lastIndex}r<t.length&&On(n,t.substring(r,t.length));var a=n.lines,s=0,l=0,h=[],u=e.textPadding,c=e.truncate,d=c&&c.outerWidth,f=c&&c.outerHeight;u&&(null!=d&&(d-=u[1]+u[3]),null!=f)&&(f-=u[0]+u[2]);for(var p=0;p<a.length;p++){for(var g=a[p],m=0,y=0,v=0;v<g.tokens.length;v++){var _=(I=g.tokens[v]).styleName&&e.rich[I.styleName]||{},x=I.textPadding=_.textPadding,w=I.font=_.font||e.font,b=I.textHeight=H(_.textHeight,Dn(w));if(x&&(b+=x[0]+x[2]),I.height=b,I.lineHeight=W(_.textLineHeight,e.textLineHeight,b),I.textAlign=_&&_.textAlign||e.textAlign,I.textVerticalAlign=_&&_.textVerticalAlign||"middle",null!=f&&s+I.lineHeight>f)return{lines:[],width:0,height:0};I.textWidth=wn(I.text,w);var M,S,C,T=_.textWidth,k=null==T||"auto"===T;"string"==typeof T&&"%"===T.charAt(T.length-1)?(I.percentWidth=T,h.push(I),T=0):(k&&(T=I.textWidth,M=(M=_.textBackgroundColor)&&M.image)&&(S=void 0,gn(M="string"==typeof(C=M)?(S=dn.get(C))&&S.image:C))&&(T=Math.max(T,M.width*b/M.height)),T+=S=x?x[1]+x[3]:0,null!=(C=null!=d?d-y:null)&&C<T&&(!k||C<S?(I.text="",I.textWidth=T=0):(I.text=Tn(I.text,C-S,w,c.ellipsis,{minChar:c.minChar}),I.textWidth=wn(I.text,w),T=I.textWidth+S))),y+=I.width=T,_&&(m=Math.max(m,I.lineHeight))}g.width=y,s+=g.lineHeight=m,l=Math.max(l,y)}for(n.outerWidth=n.width=H(e.textWidth,l),n.outerHeight=n.height=H(e.textHeight,s),u&&(n.outerWidth+=u[1]+u[3],n.outerHeight+=u[0]+u[2]),p=0;p<h.length;p++){var I,D=(I=h[p]).percentWidth;I.width=parseInt(D,10)/100*l}}return n}function On(t,e,n){for(var i=""===e,r=e.split("\n"),o=t.lines,a=0;a<r.length;a++){var s,l,h=r[a],u={styleName:n,text:h,isLineHolder:!h&&!i};a?o.push({tokens:[u]}):1===(l=(s=(o[o.length-1]||(o[0]={tokens:[]})).tokens).length)&&s[0].isLineHolder?s[0]=u:!h&&l&&!i||s.push(u)}}function Pn(t,e){var n,i,r,o,a,s=e.x,l=e.y,h=e.width,u=e.height;h<0&&(s+=h,h=-h),u<0&&(l+=u,u=-u),"number"==typeof(e=e.r)?n=i=r=o=e:e instanceof Array?1===e.length?n=i=r=o=e[0]:2===e.length?(n=r=e[0],i=o=e[1]):3===e.length?(n=e[0],i=o=e[1],r=e[2]):(n=e[0],i=e[1],r=e[2],o=e[3]):n=i=r=o=0,h<n+i&&(n*=h/(a=n+i),i*=h/a),h<r+o&&(r*=h/(a=r+o),o*=h/a),u<i+r&&(i*=u/(a=i+r),r*=u/a),u<n+o&&(n*=u/(a=n+o),o*=u/a),t.moveTo(s+n,l),t.lineTo(s+h-i,l),0!==i&&t.arc(s+h-i,l+i,i,-Math.PI/2,0),t.lineTo(s+h,l+u-r),0!==r&&t.arc(s+h-r,l+u-r,r,0,Math.PI/2),t.lineTo(s+o,l+u),0!==o&&t.arc(s+o,l+u-o,o,Math.PI/2,Math.PI),t.lineTo(s,l+n),0!==n&&t.arc(s+n,l+n,n,Math.PI,1.5*Math.PI)}xn.measureText=function(t,e){var n=w=w||b().getContext("2d");return n.font=e||_n,n.measureText(t)};var En=_n,zn={left:1,right:1,center:1},Rn={top:1,bottom:1,middle:1},Nn=[["textShadowBlur","shadowBlur",0],["textShadowOffsetX","shadowOffsetX",0],["textShadowOffsetY","shadowOffsetY",0],["textShadowColor","shadowColor","transparent"]],Bn={},Fn={};function Vn(t){Hn(t),k(t.rich,Hn)}function Hn(t){var e,n;t&&(t.font=(n=((e=t).fontSize||e.fontFamily)&&[e.fontStyle,e.fontWeight,(e.fontSize||12)+"px",e.fontFamily||"sans-serif"].join(" "))&&q(n)||e.textFont||e.font,n=t.textAlign,t.textAlign=null==(n="middle"===n?"center":n)||zn[n]?n:"left",e=t.textVerticalAlign||t.textBaseline,t.textVerticalAlign=null==(e="center"===e?"middle":e)||Rn[e]?e:"top",t.textPadding)&&(t.textPadding=X(t.textPadding))}function Wn(t,e,n,i,r,o){(i.rich?function(t,e,n,i,r,o){9!==o&&(e.__attrCachedBy=Ke),(o=t.__textCotentBlock)&&!t.__dirtyText||(o=t.__textCotentBlock=Ln(n,i)),function(t,e,n,i,r){var o=n.width,a=n.outerWidth,s=n.outerHeight,l=i.textPadding,h=jn(Fn,t,i,r),u=h.baseX,c=h.baseY,d=h.textAlign,f=(h=h.textVerticalAlign,Gn(e,i,r,u,c),r=Mn(u,a,d),u=Sn(c,s,h),r),p=u;l&&(f+=l[3],p+=l[0]);var g=f+o;Un(i)&&qn(t,e,i,r,u,a,s);for(var m,y=0;y<n.lines.length;y++){for(var v=n.lines[y],_=v.tokens,x=_.length,w=v.lineHeight,b=v.width,M=0,S=f,C=g,T=x-1;M<x&&(!(m=_[M]).textAlign||"left"===m.textAlign);)Xn(t,e,m,i,w,p,S,"left"),b-=m.width,S+=m.width,M++;for(;0<=T&&"right"===(m=_[T]).textAlign;)Xn(t,e,m,i,w,p,C,"right"),b-=m.width,C-=m.width,T--;for(S+=(o-(S-f)-(g-C)-b)/2;M<=T;)Xn(t,e,m=_[M],i,w,p,S+m.width/2,"center"),S+=m.width,M++;p+=w}}(t,e,o,i,r)}:function(t,e,n,i,r,o){var a,s=Un(i),l=!1,h=e.__attrCachedBy===Je;9!==o?(o&&(a=o.style,l=!s&&h&&a),e.__attrCachedBy=s?Ke:Je):h&&(e.__attrCachedBy=Ke),o=i.font||En,l&&o===(a.font||En)||(e.font=o),h=t.__computedFont,t.__styleFont!==o&&(t.__styleFont=o,h=t.__computedFont=e.font),o=i.textPadding;var u=i.textLineHeight,c=t.__textCotentBlock;c&&!t.__dirtyText||(c=t.__textCotentBlock=An(n,h,o,u,i.truncate)),u=c.outerHeight;var d=c.lines,f=c.lineHeight,p=(c=jn(Fn,t,i,r)).baseX,g=c.baseY,m=c.textAlign||"left",y=(c=c.textVerticalAlign,Gn(e,i,r,p,g),r=Sn(g,u,c),p),v=r;(s||o)&&(g=wn(n,h),o&&(g+=o[1]+o[3]),c=Mn(p,g,m),s&&qn(t,e,i,c,r,g,u),o)&&(y=Jn(p,m,o),v+=o[0]),e.textAlign=m,e.textBaseline="middle",e.globalAlpha=i.opacity||1;for(var _=0;_<Nn.length;_++){var x=Nn[_],w=x[0],b=x[1],M=i[w];l&&M===a[w]||(e[b]=Ze(e,b,M||x[2]))}v+=f/2,n=i.textStrokeWidth,h=l?a.textStrokeWidth:null,s=!l||n!==h,t=!l||s||i.textStroke!==a.textStroke;var S=$n(i.textStroke,n),C=Kn(i.textFill);if(S&&(s&&(e.lineWidth=n),t)&&(e.strokeStyle=S),!C||l&&i.textFill===a.textFill||(e.fillStyle=C),1===d.length)S&&e.strokeText(d[0],y,v),C&&e.fillText(d[0],y,v);else for(_=0;_<d.length;_++)S&&e.strokeText(d[_],y,v),C&&e.fillText(d[_],y,v),v+=f})(t,e,n,i,r,o)}function Gn(t,e,n,i,r){var o;n&&e.textRotation&&("center"===(o=e.textOrigin)?(i=n.width/2+n.x,r=n.height/2+n.y):o&&(i=o[0]+n.x,r=o[1]+n.y),t.translate(i,r),t.rotate(-e.textRotation),t.translate(-i,-r))}function Xn(t,e,n,i,r,o,a,s){var l=i.rich[n.styleName]||{},h=(l.text=n.text,n.textVerticalAlign),u=o+r/2;"top"===h?u=o+n.height/2:"bottom"===h&&(u=o+r-n.height/2),!n.isLineHolder&&Un(l)&&qn(t,e,l,"right"===s?a-n.width:"center"===s?a-n.width/2:a,u-n.height/2,n.width,n.height),(h=n.textPadding)&&(a=Jn(a,s,h),u-=n.height/2-h[2]-n.textHeight/2),Zn(e,"shadowBlur",W(l.textShadowBlur,i.textShadowBlur,0)),Zn(e,"shadowColor",l.textShadowColor||i.textShadowColor||"transparent"),Zn(e,"shadowOffsetX",W(l.textShadowOffsetX,i.textShadowOffsetX,0)),Zn(e,"shadowOffsetY",W(l.textShadowOffsetY,i.textShadowOffsetY,0)),Zn(e,"textAlign",s),Zn(e,"textBaseline","middle"),Zn(e,"font",n.font||En),o=$n(l.textStroke||i.textStroke,void 0),r=Kn(l.textFill||i.textFill),t=H(l.textStrokeWidth,i.textStrokeWidth),o&&(Zn(e,"lineWidth",t),Zn(e,"strokeStyle",o),e.strokeText(n.text,a,u)),r&&(Zn(e,"fillStyle",r),e.fillText(n.text,a,u))}function Un(t){return!!(t.textBackgroundColor||t.textBorderWidth&&t.textBorderColor)}function qn(t,e,n,i,r,o,a){var s,l,h=n.textBackgroundColor,u=n.textBorderWidth,c=n.textBorderColor,d=E(h);Zn(e,"shadowBlur",n.textBoxShadowBlur||0),Zn(e,"shadowColor",n.textBoxShadowColor||"transparent"),Zn(e,"shadowOffsetX",n.textBoxShadowOffsetX||0),Zn(e,"shadowOffsetY",n.textBoxShadowOffsetY||0),(d||u&&c)&&(e.beginPath(),(s=n.textBorderRadius)?Pn(e,{x:i,y:r,width:o,height:a,r:s}):e.rect(i,r,o,a),e.closePath()),d?(Zn(e,"fillStyle",h),null!=n.fillOpacity?(l=e.globalAlpha,e.globalAlpha=n.fillOpacity*n.opacity,e.fill(),e.globalAlpha=l):e.fill()):z(h)&&(s=fn(h.image,null,t,Yn,h))&&gn(s)&&e.drawImage(s,i,r,o,a),u&&c&&(Zn(e,"lineWidth",u),Zn(e,"strokeStyle",c),null!=n.strokeOpacity?(l=e.globalAlpha,e.globalAlpha=n.strokeOpacity*n.opacity,e.stroke(),e.globalAlpha=l):e.stroke())}function Yn(t,e){e.image=t}function jn(t,e,n,i){var r,o=n.x||0,a=n.y||0,s=n.textAlign,l=n.textVerticalAlign;return i&&((r=n.textPosition)instanceof Array?(o=i.x+Qn(r[0],i.width),a=i.y+Qn(r[1],i.height)):(o=(r=e&&e.calculateTextPosition?e.calculateTextPosition(Bn,n,i):Cn(Bn,n,i)).x,a=r.y,s=s||r.textAlign,l=l||r.textVerticalAlign),e=n.textOffset)&&(o+=e[0],a+=e[1]),(t=t||{}).baseX=o,t.baseY=a,t.textAlign=s,t.textVerticalAlign=l,t}function Zn(t,e,n){t[e]=Ze(t,e,n),t[e]}function $n(t,e){return null==t||e<=0||"transparent"===t||"none"===t?null:t.image||t.colorStops?"#000":t}function Kn(t){return null==t||"none"===t?null:t.image||t.colorStops?"#000":t}function Qn(t,e){return"string"==typeof t?0<=t.lastIndexOf("%")?parseFloat(t)/100*e:parseFloat(t):t}function Jn(t,e,n){return"right"===e?t-n[1]:"center"===e?t+n[3]/2-n[1]/2:t+n[3]}function ti(t,e){return null!=t&&(t||e.textBackgroundColor||e.textBorderWidth&&e.textBorderColor||e.textPadding)}function ei(){}var ni=new Be;function ii(t){for(var e in Ae.call(this,t=t||{}),t)t.hasOwnProperty(e)&&"style"!==e&&(this[e]=t[e]);this.style=new $e(t.style),this._rect=null,this.__clipPaths=null}function ri(t){ii.call(this,t)}ii.prototype={constructor:ii,type:"displayable",__dirty:!0,invisible:!(ei.prototype={constructor:ei,drawRectText:function(t,e){var n,i=this.style,r=(e=i.textRect||e,this.__dirty&&Vn(i),i.text);null!=r&&(r+=""),ti(r,i)&&(t.save(),n=this.transform,i.transformText?this.setTransform(t):n&&(ni.copy(e),ni.applyTransform(n),e=ni),Wn(this,t,r,i,e,9),t.restore())}}),z:0,z2:0,zlevel:0,draggable:!1,dragging:!1,silent:!1,culling:!1,cursor:"pointer",rectHover:!1,progressive:!1,incremental:!1,globalScaleRatio:1,beforeBrush:function(t){},afterBrush:function(t){},brush:function(t,e){},getBoundingRect:function(){},contain:function(t,e){return this.rectContain(t,e)},traverse:function(t,e){t.call(e,this)},rectContain:function(t,e){return t=this.transformCoordToLocal(t,e),this.getBoundingRect().contain(t[0],t[1])},dirty:function(){this.__dirty=this.__dirtyText=!0,this._rect=null,this.__zr&&this.__zr.refresh()},animateStyle:function(t){return this.animate("style",t)},attrKV:function(t,e){"style"!==t?Ae.prototype.attrKV.call(this,t,e):this.style.set(e)},setStyle:function(t,e){return this.style.set(t,e),this.dirty(!1),this},useStyle:function(t){return this.style=new $e(t),this.dirty(!1),this},calculateTextPosition:null},S(ii,Ae),C(ii,ei),ri.prototype={constructor:ri,type:"image",brush:function(t,e){var n,i,r,o,a,s,l=this.style,h=l.image;l.bind(t,this,e),(e=this._image=fn(h,this._image,this,this.onload))&&gn(e)&&(h=l.x||0,n=l.y||0,i=l.width,r=l.height,o=e.width/e.height,null==i&&null!=r?i=r*o:null==r&&null!=i?r=i/o:null==i&&null==r&&(i=e.width,r=e.height),this.setTransform(t),l.sWidth&&l.sHeight?(a=l.sx||0,s=l.sy||0,t.drawImage(e,a,s,l.sWidth,l.sHeight,h,n,i,r)):l.sx&&l.sy?(a=l.sx,s=l.sy,t.drawImage(e,a,s,i-a,r-s,h,n,i,r)):t.drawImage(e,h,n,i,r),null!=l.text)&&(this.restoreTransform(t),this.drawRectText(t,this.getBoundingRect()))},getBoundingRect:function(){var t=this.style;return this._rect||(this._rect=new Be(t.x||0,t.y||0,t.width||0,t.height||0)),this._rect}},S(ri,ii);var oi=314159;function ai(t){return parseInt(t,10)}var si=new Be(0,0,0,0),li=new Be(0,0,0,0);function hi(t,e,n){this.type="canvas";var i,r=!t.nodeName||"CANVAS"===t.nodeName.toUpperCase();this._opts=n=_({},n||{}),this.dpr=n.devicePixelRatio||ke,this._singleCanvas=r,(o=(this.root=t).style)&&(o["-webkit-tap-highlight-color"]="transparent",o["-webkit-user-select"]=o["user-select"]=o["-webkit-touch-callout"]="none",t.innerHTML=""),this.storage=e;var o=this._zlevelList=[];e=this._layers={},this._layerConfig={},this._needsManuallyCompositing=!1,r?(r=t.width,i=t.height,null!=n.width&&(r=n.width),null!=n.height&&(i=n.height),this.dpr=n.devicePixelRatio||1,t.width=r*this.dpr,t.height=i*this.dpr,this._width=r,this._height=i,(n=new un(t,this,this.dpr)).__builtin__=!0,n.initContext(),(e[oi]=n).zlevel=oi,o.push(oi),this._domRoot=t):(this._width=this._getSize(0),this._height=this._getSize(1),n=this._domRoot=(r=this._width,i=this._height,(e=document.createElement("div")).style.cssText=["position:relative","width:"+r+"px","height:"+i+"px","padding:0","margin:0","border-width:0"].join(";")+";",e),t.appendChild(n)),this._hoverlayer=null,this._hoverElements=[]}function ui(t){this.stage=(t=t||{}).stage||{},this.onframe=t.onframe||function(){},this._clips=[],this._running=!1,this._time,this._pausedTime,this._pauseStart,this._paused=!1,ft.call(this)}hi.prototype={constructor:hi,getType:function(){return"canvas"},isSingleCanvas:function(){return this._singleCanvas},getViewportRoot:function(){return this._domRoot},getViewportRootOffset:function(){var t=this.getViewportRoot();if(t)return{offsetLeft:t.offsetLeft||0,offsetTop:t.offsetTop||0}},refresh:function(t){var e=this.storage.getDisplayList(!0),n=this._zlevelList;this._redrawId=Math.random(),this._paintList(e,t,this._redrawId);for(var i=0;i<n.length;i++){var r,o=n[i];!(o=this._layers[o]).__builtin__&&o.refresh&&(r=0===i?this._backgroundColor:null,o.refresh(r))}return this.refreshHover(),this},addHover:function(t,e){var n;if(!t.__hoverMir)return((n=new t.constructor({style:t.style,shape:t.shape,z:t.z,z2:t.z2,silent:t.silent})).__from=t).__hoverMir=n,e&&n.setStyle(e),this._hoverElements.push(n),n},removeHover:function(t){var e=t.__hoverMir,n=this._hoverElements;0<=(e=M(n,e))&&n.splice(e,1),t.__hoverMir=null},clearHover:function(t){for(var e=this._hoverElements,n=0;n<e.length;n++){var i=e[n].__from;i&&(i.__hoverMir=null)}e.length=0},refreshHover:function(){var t=this._hoverElements,e=t.length;if((n=this._hoverlayer)&&n.clear(),e){Ue(t,this.storage.displayableSortFunc);var n,i={};(n=n||(this._hoverlayer=this.getLayer(1e5))).ctx.save();for(var r=0;r<e;){var o=t[r],a=o.__from;a&&a.__zr?(r++,a.invisible||(o.transform=a.transform,o.invTransform=a.invTransform,o.__clipPaths=a.__clipPaths,this._doPaintEl(o,n,!0,i))):(t.splice(r,1),a.__hoverMir=null,e--)}n.ctx.restore()}},getHoverLayer:function(){return this.getLayer(1e5)},_paintList:function(t,e,n){var i,r;this._redrawId!==n||(e=e||!1,this._updateLayerStatus(t),i=this._doPaintList(t,e),this._needsManuallyCompositing&&this._compositeManually(),i)||(r=this,cn((function(){r._paintList(t,e,n)})))},_compositeManually:function(){var t=this.getLayer(oi).ctx,e=this._domRoot.width,n=this._domRoot.height;t.clearRect(0,0,e,n),this.eachBuiltinLayer((function(i){i.virtual&&t.drawImage(i.dom,0,0,e,n)}))},_doPaintList:function(t,e){for(var n=[],i=0;i<this._zlevelList.length;i++){var r=this._zlevelList[i];(l=this._layers[r]).__builtin__&&l!==this._hoverlayer&&(l.__dirty||e)&&n.push(l)}for(var a=!0,s=0;s<n.length;s++){var l,h,u=(l=n[s]).ctx,c={},d=(u.save(),e?l.__startIndex:l.__drawIndex),f=!e&&l.incremental&&Date.now,p=f&&Date.now(),g=l.zlevel===this._zlevelList[0]?this._backgroundColor:null;l.__startIndex!==l.__endIndex&&(d!==l.__startIndex||(h=t[d]).incremental&&h.notClear&&!e)||l.clear(!1,g),-1===d&&(console.error("For some unknown reason. drawIndex is -1"),d=l.__startIndex);for(var m=d;m<l.__endIndex;m++){var y=t[m];if(this._doPaintEl(y,l,e,c),y.__dirty=y.__dirtyText=!1,f&&15<Date.now()-p)break}l.__drawIndex=m,l.__drawIndex<l.__endIndex&&(a=!1),c.prevElClipPaths&&u.restore(),u.restore()}return o.wxa&&k(this._layers,(function(t){t&&t.ctx&&t.ctx.draw&&t.ctx.draw()})),a},_doPaintEl:function(t,e,n,i){var r=e.ctx,o=t.transform;if((e.__dirty||n)&&!t.invisible&&0!==t.style.opacity&&(!o||o[0]||o[3])&&(!t.culling||(e=t,n=this._width,o=this._height,si.copy(e.getBoundingRect()),e.transform&&si.applyTransform(e.transform),li.width=n,li.height=o,si.intersect(li)))){if(e=t.__clipPaths,(!(n=i.prevElClipPaths)||function(t,e){if(t!==e){if(!t||!e||t.length!==e.length)return 1;for(var n=0;n<t.length;n++)if(t[n]!==e[n])return 1}}(e,n))&&(n&&(r.restore(),i.prevElClipPaths=null,i.prevEl=null),e)){r.save();for(var a=e,s=r,l=0;l<a.length;l++){var h=a[l];h.setTransform(s),s.beginPath(),h.buildPath(s,h.shape),s.clip(),h.restoreTransform(s)}i.prevElClipPaths=e}t.beforeBrush&&t.beforeBrush(r),t.brush(r,i.prevEl||null),(i.prevEl=t).afterBrush&&t.afterBrush(r)}},getLayer:function(t,e){this._singleCanvas&&!this._needsManuallyCompositing&&(t=oi);var n=this._layers[t];return n||((n=new un("zr_"+t,this,this.dpr)).zlevel=t,n.__builtin__=!0,this._layerConfig[t]?v(n,this._layerConfig[t],!0):this._layerConfig[t-.01]&&v(n,this._layerConfig[t-.01],!0),e&&(n.virtual=e),this.insertLayer(t,n),n.initContext()),n},insertLayer:function(t,e){var n,i=this._layers,r=this._zlevelList,o=r.length,a=null,s=-1,l=this._domRoot;if(!i[t]&&(n=e)&&(n.__builtin__||"function"==typeof n.resize&&"function"==typeof n.refresh)){if(0<o&&t>r[0]){for(s=0;s<o-1&&!(r[s]<t&&r[s+1]>t);s++);a=i[r[s]]}r.splice(s+1,0,t),(i[t]=e).virtual||(a?(n=a.dom).nextSibling?l.insertBefore(e.dom,n.nextSibling):l.appendChild(e.dom):l.firstChild?l.insertBefore(e.dom,l.firstChild):l.appendChild(e.dom))}},eachLayer:function(t,e){for(var n,i=this._zlevelList,r=0;r<i.length;r++)n=i[r],t.call(e,this._layers[n],n)},eachBuiltinLayer:function(t,e){for(var n,i,r=this._zlevelList,o=0;o<r.length;o++)i=r[o],(n=this._layers[i]).__builtin__&&t.call(e,n,i)},eachOtherLayer:function(t,e){for(var n,i,r=this._zlevelList,o=0;o<r.length;o++)i=r[o],(n=this._layers[i]).__builtin__||t.call(e,n,i)},getLayers:function(){return this._layers},_updateLayerStatus:function(t){function e(t){r&&(r.__endIndex!==t&&(r.__dirty=!0),r.__endIndex=t)}if(this.eachBuiltinLayer((function(t,e){t.__dirty=t.__used=!1})),this._singleCanvas)for(var n=1;n<t.length;n++)if((a=t[n]).zlevel!==t[n-1].zlevel||a.incremental){this._needsManuallyCompositing=!0;break}var i,r=null,o=0;for(n=0;n<t.length;n++){var a,s,l=(a=t[n]).zlevel;i!==l&&(i=l,o=0),a.incremental?((s=this.getLayer(l+.001,this._needsManuallyCompositing)).incremental=!0,o=1):s=this.getLayer(l+(0<o?.01:0),this._needsManuallyCompositing),s.__builtin__||s.id,s!==r&&(s.__used=!0,s.__startIndex!==n&&(s.__dirty=!0),s.__startIndex=n,s.incremental?s.__drawIndex=-1:s.__drawIndex=n,e(n),r=s),a.__dirty&&(s.__dirty=!0,s.incremental)&&s.__drawIndex<0&&(s.__drawIndex=n)}e(n),this.eachBuiltinLayer((function(t,e){!t.__used&&0<t.getElementCount()&&(t.__dirty=!0,t.__startIndex=t.__endIndex=t.__drawIndex=0),t.__dirty&&t.__drawIndex<0&&(t.__drawIndex=t.__startIndex)}))},clear:function(){return this.eachBuiltinLayer(this._clearLayer),this},_clearLayer:function(t){t.clear()},setBackgroundColor:function(t){this._backgroundColor=t},configLayer:function(t,e){if(e){var n=this._layerConfig;n[t]?v(n[t],e,!0):n[t]=e;for(var i=0;i<this._zlevelList.length;i++){var r=this._zlevelList[i];r!==t&&r!==t+.01||v(this._layers[r],n[t],!0)}}},delLayer:function(t){var e=this._layers,n=this._zlevelList,i=e[t];i&&(i.dom.parentNode.removeChild(i.dom),delete e[t],n.splice(M(n,t),1))},resize:function(t,e){if(this._domRoot.style){var n=this._domRoot,i=(n.style.display="none",this._opts);if(null!=t&&(i.width=t),null!=e&&(i.height=e),t=this._getSize(0),e=this._getSize(1),n.style.display="",this._width!==t||e!==this._height){for(var r in n.style.width=t+"px",n.style.height=e+"px",this._layers)this._layers.hasOwnProperty(r)&&this._layers[r].resize(t,e);k(this._progressiveLayers,(function(n){n.resize(t,e)})),this.refresh(!0)}this._width=t,this._height=e}else{if(null==t||null==e)return;this._width=t,this._height=e,this.getLayer(oi).resize(t,e)}return this},clearLayer:function(t){(t=this._layers[t])&&t.clear()},dispose:function(){this.root.innerHTML="",this.root=this.storage=this._domRoot=this._layers=null},getRenderedCanvas:function(t){if(this._singleCanvas&&!this._compositeManually)return this._layers[oi].dom;var e=new un("image",this,(t=t||{}).pixelRatio||this.dpr);if(e.initContext(),e.clear(!1,t.backgroundColor||this._backgroundColor),t.pixelRatio<=this.dpr){this.refresh();var n=e.dom.width,i=e.dom.height,r=e.ctx;this.eachLayer((function(t){t.__builtin__?r.drawImage(t.dom,0,0,n,i):t.renderToCanvas&&(e.ctx.save(),t.renderToCanvas(e.ctx),e.ctx.restore())}))}else for(var o={},a=this.storage.getDisplayList(!0),s=0;s<a.length;s++){var l=a[s];this._doPaintEl(l,e,!0,o)}return e.dom},getWidth:function(){return this._width},getHeight:function(){return this._height},_getSize:function(t){var e,n=this._opts,i=["width","height"][t],r=["clientWidth","clientHeight"][t],o=["paddingLeft","paddingTop"][t];return t=["paddingRight","paddingBottom"][t],null!=n[i]&&"auto"!==n[i]?parseFloat(n[i]):(n=this.root,e=document.defaultView.getComputedStyle(n),(n[r]||ai(e[i])||ai(n.style[i]))-(ai(e[o])||0)-(ai(e[t])||0)|0)},pathToImage:function(t,e){e=e||this.dpr;var n=document.createElement("canvas"),i=n.getContext("2d"),r=t.getBoundingRect(),o=t.style,a=o.shadowBlur*e,s=o.shadowOffsetX*e,l=o.shadowOffsetY*e,h=(o=o.hasStroke()?o.lineWidth:0,Math.max(o/2,a-s)),u=(s=Math.max(o/2,s+a),Math.max(o/2,a-l));return o=Math.max(o/2,l+a),l=r.width+h+s,a=r.height+u+o,n.width=l*e,n.height=a*e,i.scale(e,e),i.clearRect(0,0,l,a),i.dpr=e,s={position:t.position,rotation:t.rotation,scale:t.scale},t.position=[h-r.x,u-r.y],t.rotation=0,t.scale=[1,1],t.updateTransform(),t&&t.brush(i),o=new ri({style:{x:0,y:0,image:n}}),null!=s.position&&(o.position=t.position=s.position),null!=s.rotation&&(o.rotation=t.rotation=s.rotation),null!=s.scale&&(o.scale=t.scale=s.scale),o}},ui.prototype={constructor:ui,addClip:function(t){this._clips.push(t)},addAnimator:function(t){t.animation=this;for(var e=t.getClips(),n=0;n<e.length;n++)this.addClip(e[n])},removeClip:function(t){0<=(t=M(this._clips,t))&&this._clips.splice(t,1)},removeAnimator:function(t){for(var e=t.getClips(),n=0;n<e.length;n++)this.removeClip(e[n]);t.animation=null},_update:function(){for(var t=(new Date).getTime()-this._pausedTime,e=t-this._time,n=this._clips,i=n.length,r=[],o=[],a=0;a<i;a++){var s=n[a],l=s.step(t,e);l&&(r.push(l),o.push(s))}for(a=0;a<i;)n[a]._needsRemove?(n[a]=n[i-1],n.pop(),i--):a++;for(i=r.length,a=0;a<i;a++)o[a].fire(r[a]);this._time=t,this.onframe(e),this.trigger("frame",e),this.stage.update&&this.stage.update()},_startLoop:function(){var t=this;this._running=!0,cn((function e(){t._running&&(cn(e),t._paused||t._update())}))},start:function(){this._time=(new Date).getTime(),this._pausedTime=0,this._startLoop()},stop:function(){this._running=!1},pause:function(){this._paused||(this._pauseStart=(new Date).getTime(),this._paused=!0)},resume:function(){this._paused&&(this._pausedTime+=(new Date).getTime()-this._pauseStart,this._paused=!1)},clear:function(){this._clips=[]},isFinished:function(){return!this._clips.length},animate:function(t,e){return t=new Ce(t,(e=e||{}).loop,e.getter,e.setter),this.addAnimator(t),t}},C(ui,ft);var ci,di=o.domSupported,fi=(ci={pointerdown:1,pointerup:1,pointermove:1,pointerout:1},{mouse:u=["click","dblclick","mousewheel","mouseout","mouseup","mousedown","mousemove","contextmenu"],touch:["touchstart","touchend","touchmove"],pointer:I(u,(function(t){var e=t.replace("mouse","pointer");return ci.hasOwnProperty(e)?e:t}))}),pi=["mousemove","mouseup"],gi=["pointermove","pointerup"];function mi(t){return"mousewheel"===t&&o.browser.firefox?"DOMMouseScroll":t}function yi(t){return"pen"===(t=t.pointerType)||"touch"===t}function vi(t){t&&(t.zrByTouch=!0)}function _i(t,e){for(var n=e,i=!1;n&&9!==n.nodeType&&!(i=n.domBelongToZr||n!==e&&n===t.painterRoot);)n=n.parentNode;return i}function xi(t,e){this.type=e.type,this.target=this.currentTarget=t.dom,this.pointerType=e.pointerType,this.clientX=e.clientX,this.clientY=e.clientY}var wi=xi.prototype,bi=(wi.stopPropagation=wi.stopImmediatePropagation=wi.preventDefault=Q,{mousedown:function(t){t=kt(this.dom,t),this._mayPointerCapture=[t.zrX,t.zrY],this.trigger("mousedown",t)},mousemove:function(t){t=kt(this.dom,t);var e=this._mayPointerCapture;!e||t.zrX===e[0]&&t.zrY===e[1]||Ti(this,!0),this.trigger("mousemove",t)},mouseup:function(t){t=kt(this.dom,t),Ti(this,!1),this.trigger("mouseup",t)},mouseout:function(t){t=kt(this.dom,t),this._pointerCapturing&&(t.zrEventControl="no_globalout");var e=t.toElement||t.relatedTarget;t.zrIsToLocalDOM=_i(this,e),this.trigger("mouseout",t)},touchstart:function(t){vi(t=kt(this.dom,t)),this._lastTouchMoment=new Date,this.handler.processGesture(t,"start"),bi.mousemove.call(this,t),bi.mousedown.call(this,t)},touchmove:function(t){vi(t=kt(this.dom,t)),this.handler.processGesture(t,"change"),bi.mousemove.call(this,t)},touchend:function(t){vi(t=kt(this.dom,t)),this.handler.processGesture(t,"end"),bi.mouseup.call(this,t),+new Date-this._lastTouchMoment<300&&bi.click.call(this,t)},pointerdown:function(t){bi.mousedown.call(this,t)},pointermove:function(t){yi(t)||bi.mousemove.call(this,t)},pointerup:function(t){bi.mouseup.call(this,t)},pointerout:function(t){yi(t)||bi.mouseout.call(this,t)}}),Mi=(k(["click","mousewheel","dblclick","contextmenu"],(function(t){bi[t]=function(e){e=kt(this.dom,e),this.trigger(t,e)}})),{pointermove:function(t){yi(t)||Mi.mousemove.call(this,t)},pointerup:function(t){Mi.mouseup.call(this,t)},mousemove:function(t){this.trigger("mousemove",t)},mouseup:function(t){var e=this._pointerCapturing;Ti(this,!1),this.trigger("mouseup",t),e&&(t.zrEventControl="only_globalout",this.trigger("mouseout",t))}});function Si(t,e,n,i){t.mounted[e]=n,t.listenerOpts[e]=i,t=t.domTarget,e=mi(e),n=n,i=i,wt?t.addEventListener(e,n,i):t.attachEvent("on"+e,n)}function Ci(t){var e,n,i,r,o,a=t.mounted;for(e in a)a.hasOwnProperty(e)&&(n=t.domTarget,i=mi(e),r=a[e],o=t.listenerOpts[e],wt?n.removeEventListener(i,r,o):n.detachEvent("on"+i,r));t.mounted={}}function Ti(t,e){var n;t._mayPointerCapture=null,di&&t._pointerCapturing^e&&(t._pointerCapturing=e,n=t._globalHandlerScope,e?function(t,e){function n(n){Si(e,n,(function(i){var r;i=Tt(i),_i(t,i.target)||(r=i,i=kt(t.dom,new xi(t,r),!0),e.domHandlers[n].call(t,i))}),{capture:!0})}o.pointerEventsSupported?k(gi,n):o.touchEventsSupported||k(pi,n)}(t,n):Ci(n))}function ki(t,e){this.domTarget=t,this.domHandlers=e,this.mounted={},this.listenerOpts={},this.touchTimer=null,this.touching=!1}function Ii(t,e){ft.call(this),this.dom=t,this.painterRoot=e,this._localHandlerScope=new ki(t,bi),di&&(this._globalHandlerScope=new ki(document,Mi)),this._pointerCapturing=!1,this._mayPointerCapture=null,function(t,e){var n=e.domHandlers;o.pointerEventsSupported?k(fi.pointer,(function(i){Si(e,i,(function(e){n[i].call(t,e)}))})):(o.touchEventsSupported&&k(fi.touch,(function(i){Si(e,i,(function(r){var o;n[i].call(t,r),(o=e).touching=!0,null!=o.touchTimer&&(clearTimeout(o.touchTimer),o.touchTimer=null),o.touchTimer=setTimeout((function(){o.touching=!1,o.touchTimer=null}),700)}))})),k(fi.mouse,(function(i){Si(e,i,(function(r){r=Tt(r),e.touching||n[i].call(t,r)}))})))}(this,this._localHandlerScope)}var Di=((wi=Ii.prototype).dispose=function(){Ci(this._localHandlerScope),di&&Ci(this._globalHandlerScope)},wi.setCursor=function(t){this.dom.style&&(this.dom.style.cursor=t||"default")},C(Ii,ft),!o.canvasSupported),Ai={canvas:hi},Li={};function Oi(t,e){return t=new Pi(n++,t,e),Li[t.id]=t}var Pi=function(t,e,n){n=n||{},this.dom=e,this.id=t;var i=this,r=new Ye,a=n.renderer;if(Di){if(!Ai.vml)throw new Error("You need to require 'zrender/vml/vml' to support IE8");a="vml"}else a&&Ai[a]||(a="canvas");a=new Ai[a](e,r,n,t),this.storage=r,this.painter=a,e=o.node||o.worker?null:new Ii(a.getViewportRoot(),a.root);var s=(this.handler=new Et(r,a,e,a.root),this.animation=new ui({stage:{update:A(this.flush,this)}}),this.animation.start(),this._needsRefresh,r.delFromStorage),l=r.addToStorage;r.delFromStorage=function(t){s.call(r,t),t&&t.removeSelfFromZr(i)},r.addToStorage=function(t){l.call(r,t),t.addSelfToZr(i)}},Ei=(Pi.prototype={constructor:Pi,getId:function(){return this.id},add:function(t){this.storage.addRoot(t),this._needsRefresh=!0},remove:function(t){this.storage.delRoot(t),this._needsRefresh=!0},configLayer:function(t,e){this.painter.configLayer&&this.painter.configLayer(t,e),this._needsRefresh=!0},setBackgroundColor:function(t){this.painter.setBackgroundColor&&this.painter.setBackgroundColor(t),this._needsRefresh=!0},refreshImmediately:function(){this._needsRefresh=this._needsRefreshHover=!1,this.painter.refresh(),this._needsRefresh=this._needsRefreshHover=!1},refresh:function(){this._needsRefresh=!0},flush:function(){var t;this._needsRefresh&&(t=!0,this.refreshImmediately()),this._needsRefreshHover&&(t=!0,this.refreshHoverImmediately()),t&&this.trigger("rendered")},addHover:function(t,e){if(this.painter.addHover)return t=this.painter.addHover(t,e),this.refreshHover(),t},removeHover:function(t){this.painter.removeHover&&(this.painter.removeHover(t),this.refreshHover())},clearHover:function(){this.painter.clearHover&&(this.painter.clearHover(),this.refreshHover())},refreshHover:function(){this._needsRefreshHover=!0},refreshHoverImmediately:function(){this._needsRefreshHover=!1,this.painter.refreshHover&&this.painter.refreshHover()},resize:function(t){this.painter.resize((t=t||{}).width,t.height),this.handler.resize()},clearAnimation:function(){this.animation.clear()},getWidth:function(){return this.painter.getWidth()},getHeight:function(){return this.painter.getHeight()},pathToImage:function(t,e){return this.painter.pathToImage(t,e)},setCursorStyle:function(t){this.handler.setCursorStyle(t)},findHover:function(t,e){return this.handler.findHover(t,e)},on:function(t,e,n){this.handler.on(t,e,n)},off:function(t,e){this.handler.off(t,e)},trigger:function(t,e){this.handler.trigger(t,e)},clear:function(){this.storage.delRoot(),this.painter.clear()},dispose:function(){var t;this.animation.stop(),this.clear(),this.storage.dispose(),this.painter.dispose(),this.handler.dispose(),this.animation=this.storage=this.painter=this.handler=null,t=this.id,delete Li[t]}},k),zi=z,Ri=O,Ni="series\0";function Bi(t){return t instanceof Array?t:null==t?[]:[t]}function Fi(t,e,n){if(t){t[e]=t[e]||{},t.emphasis=t.emphasis||{},t.emphasis[e]=t.emphasis[e]||{};for(var i=0,r=n.length;i<r;i++){var o=n[i];!t.emphasis[e].hasOwnProperty(o)&&t[e].hasOwnProperty(o)&&(t.emphasis[e][o]=t[e][o])}}}var Vi=["fontStyle","fontWeight","fontSize","fontFamily","rich","tag","color","textBorderColor","textBorderWidth","width","height","lineHeight","align","verticalAlign","baseline","shadowColor","shadowBlur","shadowOffsetX","shadowOffsetY","textShadowColor","textShadowBlur","textShadowOffsetX","textShadowOffsetY","backgroundColor","borderColor","borderWidth","borderRadius","padding"];function Hi(t){return!zi(t)||Ri(t)||t instanceof Date?t:t.value}function Wi(t,e){e=(e||[]).slice();var n=I(t||[],(function(t,e){return{exist:t}}));return Ei(e,(function(t,i){if(zi(t)){for(var r=0;r<n.length;r++)if(!n[r].option&&null!=t.id&&n[r].exist.id===t.id+"")return n[r].option=t,void(e[i]=null);for(r=0;r<n.length;r++){var o=n[r].exist;if(!(n[r].option||null!=o.id&&null!=t.id||null==t.name||Xi(t)||Xi(o)||o.name!==t.name+""))return n[r].option=t,void(e[i]=null)}}})),Ei(e,(function(t,e){if(zi(t)){for(var i=0;i<n.length;i++){var r=n[i].exist;if(!n[i].option&&!Xi(r)&&null==t.id){n[i].option=t;break}}i>=n.length&&n.push({option:t})}})),n}function Gi(t){return(t=t.name)&&t.indexOf(Ni)}function Xi(t){return zi(t)&&t.id&&0===(t.id+"").indexOf("\0_ec_\0")}function Ui(t,e){return null!=e.dataIndexInside?e.dataIndexInside:null!=e.dataIndex?O(e.dataIndex)?I(e.dataIndex,(function(e){return t.indexOfRawIndex(e)})):t.indexOfRawIndex(e.dataIndex):null!=e.name?O(e.name)?I(e.name,(function(e){return t.indexOfName(e)})):t.indexOfName(e.name):void 0}function qi(){var t="__\0ec_inner_"+Yi+++"_"+Math.random().toFixed(5);return function(e){return e[t]||(e[t]={})}}var Yi=0;function ji(t,e,n){E(e)&&((i={})[e+"Index"]=0,e=i);var i=n&&n.defaultMainType,r=(!i||Zi(e,i+"Index")||Zi(e,i+"Id")||Zi(e,i+"Name")||(e[i+"Index"]=0),{});return Ei(e,(function(i,o){var a,s;i=e[o],"dataIndex"===o||"dataIndexInside"===o?r[o]=i:(a=(o=o.match(/^(\w+)(Index|Id|Name)$/)||[])[1],o=(o[2]||"").toLowerCase(),!a||!o||null==i||"index"===o&&"none"===i||n&&n.includeMainTypes&&M(n.includeMainTypes,a)<0||(s={mainType:a},"index"===o&&"all"===i||(s[o]=i),o=t.queryComponents(s),r[a+"Models"]=o,r[a+"Model"]=o[0]))})),r}function Zi(t,e){return t&&t.hasOwnProperty(e)}function $i(t,e,n){t.setAttribute?t.setAttribute(e,n):t[e]=n}var Ki="___EC__COMPONENT__CONTAINER___";function Qi(t){var e={main:"",sub:""};return t&&(t=t.split("."),e.main=t[0]||"",e.sub=t[1]||""),e}function Ji(t,n){(t.$constructor=t).extend=function(t){function i(){(t.$constructor||r).apply(this,arguments)}e&&k(n,(function(e){t[e]||console.warn("Method `"+e+"` should be implemented"+(t.type?" in "+t.type:"")+".")}));var r=this;return _(i.prototype,t),i.extend=this.extend,i.superCall=nr,i.superApply=ir,S(i,this),i.superClass=r,i}}var tr=0;function er(t){var n=["__\0is_clz",tr++,Math.random().toFixed(3)].join("_");t.prototype[n]=!0,e&&U(!t.isInstance,'The method "is" can not be defined.'),t.isInstance=function(t){return!(!t||!t[n])}}function nr(t,e){var n=G(arguments,2);return this.superClass.prototype[e].apply(t,n)}function ir(t,e,n){return this.superClass.prototype[e].apply(t,n)}function rr(t,n){n=n||{};var i,r={};t.registerClass=function(t,n){var i;return n&&(U(/^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)?$/.test(i=n),'componentType "'+i+'" illegal'),(n=Qi(n)).sub?n.sub!==Ki&&((function(t){var e=r[t.main];return e&&e[Ki]||(e=r[t.main]={___EC__COMPONENT__CONTAINER___:!0}),e}(n))[n.sub]=t):(e&&r[n.main]&&console.warn(n.main+" exists."),r[n.main]=t)),t},t.getClass=function(t,e,n){var i=r[t];if(i&&i[Ki]&&(i=e?i[e]:null),n&&!i)throw new Error(e?"Component "+t+"."+(e||"")+" not exists. Load it first.":t+".type should be specified.");return i},t.getClassesByMainType=function(t){t=Qi(t);var e=[];return(t=r[t.main])&&t[Ki]?k(t,(function(t,n){n!==Ki&&e.push(t)})):e.push(t),e},t.hasClass=function(t){return t=Qi(t),!!r[t.main]},t.getAllClassMainTypes=function(){var t=[];return k(r,(function(e,n){t.push(n)})),t},t.hasSubTypes=function(t){return t=Qi(t),(t=r[t.main])&&t[Ki]},t.parseClassType=Qi,n.registerWhenExtend&&(i=t.extend)&&(t.extend=function(e){var n=i.call(this,e);return t.registerClass(n,e.type)})}function or(t){for(var e=0;e<t.length;e++)t[e][1]||(t[e][1]=t[e][0]);return function(e,n,i){for(var r={},o=0;o<t.length;o++){var a=t[o][1];n&&0<=M(n,a)||i&&M(i,a)<0||null!=(a=e.getShallow(a))&&(r[t[o][0]]=a)}return r}}var ar=or([["lineWidth","width"],["stroke","color"],["opacity"],["shadowBlur"],["shadowOffsetX"],["shadowOffsetY"],["shadowColor"]]),sr=(wi={getLineStyle:function(t){return(t=ar(this,t)).lineDash=this.getLineDash(t.lineWidth),t},getLineDash:function(t){null==t&&(t=1);var e=this.get("type"),n=Math.max(t,2);return t*=4,"solid"!==e&&null!=e&&("dashed"===e?[t,t]:[n,n])}},or([["fill","color"],["shadowBlur"],["shadowOffsetX"],["shadowOffsetY"],["opacity"],["shadowColor"]])),lr={getAreaStyle:function(t,e){return sr(this,t,e)}},hr=Math.pow,ur=Math.sqrt,cr=ur(3),dr=tt(),fr=tt(),pr=tt();function gr(t){return-1e-8<t&&t<1e-8}function mr(t){return 1e-8<t||t<-1e-8}function yr(t,e,n,i,r){var o=1-r;return o*o*(o*t+3*r*e)+r*r*(r*i+3*o*n)}function vr(t,e,n,i,r){var o=1-r;return 3*(((e-t)*o+2*(n-e)*r)*o+(i-n)*r*r)}function _r(t,e,n,i,r){var o,a=6*n-12*e+6*t;return i=9*e+3*i-3*t-9*n,n=3*e-3*t,e=0,gr(i)?mr(a)&&0<=(o=-n/a)&&o<=1&&(r[e++]=o):gr(t=a*a-4*i*n)?r[0]=-a/(2*i):0<t&&(t=(-a-(n=ur(t)))/(2*i),0<=(o=(-a+n)/(2*i))&&o<=1&&(r[e++]=o),0<=t)&&t<=1&&(r[e++]=t),e}function xr(t,e,n,i,r,o){var a=(e-t)*r+t,s=(e=(n-e)*r+e,n=(i-n)*r+n,(e-a)*r+a);r=((e=(n-e)*r+e)-s)*r+s,o[0]=t,o[1]=a,o[2]=s,o[3]=r,o[4]=r,o[5]=e,o[6]=n,o[7]=i}function wr(t,e,n,i){var r=1-i;return r*(r*t+2*i*e)+i*i*n}function br(t,e,n,i){return 2*((1-i)*(e-t)+i*(n-e))}function Mr(t,e,n){return 0==(n=t+n-2*e)?.5:(t-e)/n}function Sr(t,e,n,i,r){var o=(e-t)*i+t;i=((e=(n-e)*i+e)-o)*i+o,r[0]=t,r[1]=o,r[2]=i,r[3]=i,r[4]=e,r[5]=n}var Cr=Math.min,Tr=Math.max,kr=Math.sin,Ir=Math.cos,Dr=2*Math.PI,Ar=tt(),Lr=tt(),Or=tt();function Pr(t,e,n){if(0!==t.length){for(var i=t[0],r=i[0],o=i[0],a=i[1],s=i[1],l=1;l<t.length;l++)i=t[l],r=Cr(r,i[0]),o=Tr(o,i[0]),a=Cr(a,i[1]),s=Tr(s,i[1]);e[0]=r,e[1]=a,n[0]=o,n[1]=s}}function Er(t,e,n,i,r,o){r[0]=Cr(t,n),r[1]=Cr(e,i),o[0]=Tr(t,n),o[1]=Tr(e,i)}var zr=[],Rr=[];function Nr(t){this._saveData=!t,this._saveData&&(this.data=[]),this._ctx=null}var Br={M:1,L:2,C:3,Q:4,A:5,Z:6,R:7},Fr=[],Vr=[],Hr=[],Wr=[],Gr=Math.min,Xr=Math.max,Ur=Math.cos,qr=Math.sin,Yr=Math.sqrt,jr=Math.abs,Zr="undefined"!=typeof Float32Array;function $r(t,e,n,i,r,o,a){var s;if(0!==r)return s=0,!(e+(r=r)<a&&i+r<a||a<e-r&&a<i-r||t+r<o&&n+r<o||o<t-r&&o<n-r)&&(t===n?Math.abs(o-t)<=r/2:(o=(s=(e-i)/(t-n))*o-a+(t*i-n*e)/(t-n))*o/(s*s+1)<=r/2*r/2)}function Kr(t,e,n,i,r,o,a,s,l,h,u){if(0!==l)return!(e+(l=l)<u&&i+l<u&&o+l<u&&s+l<u||u<e-l&&u<i-l&&u<o-l&&u<s-l||t+l<h&&n+l<h&&r+l<h&&a+l<h||h<t-l&&h<n-l&&h<r-l&&h<a-l)&&function(t,e,n,i,r,o,a,s,l,h,u){var c,d,f,p,g=.005,m=1/0;dr[0]=l,dr[1]=h;for(var y=0;y<1;y+=.05)fr[0]=yr(t,n,r,a,y),fr[1]=yr(e,i,o,s,y),(f=st(dr,fr))<m&&(c=y,m=f);m=1/0;for(var v=0;v<32&&!(g<1e-4);v++)d=c+g,fr[0]=yr(t,n,r,a,p=c-g),fr[1]=yr(e,i,o,s,p),f=st(fr,dr),0<=p&&f<m?(c=p,m=f):(pr[0]=yr(t,n,r,a,d),pr[1]=yr(e,i,o,s,d),p=st(pr,dr),d<=1&&p<m?(c=d,m=p):g*=.5);return ur(m)}(t,e,n,i,r,o,a,s,h,u)<=l/2}function Qr(t,e,n,i,r,o,a,s,l){if(0!==a)return!(e+(a=a)<l&&i+a<l&&o+a<l||l<e-a&&l<i-a&&l<o-a||t+a<s&&n+a<s&&r+a<s||s<t-a&&s<n-a&&s<r-a)&&function(t,e,n,i,r,o,a,s,l){var h,u=.005,c=1/0;dr[0]=a,dr[1]=s;for(var d=0;d<1;d+=.05)fr[0]=wr(t,n,r,d),fr[1]=wr(e,i,o,d),(m=st(dr,fr))<c&&(h=d,c=m);c=1/0;for(var f=0;f<32&&!(u<1e-4);f++){var p=h-u,g=h+u,m=(fr[0]=wr(t,n,r,p),fr[1]=wr(e,i,o,p),st(fr,dr));0<=p&&m<c?(h=p,c=m):(pr[0]=wr(t,n,r,g),pr[1]=wr(e,i,o,g),p=st(pr,dr),g<=1&&p<c?(h=g,c=p):u*=.5)}return ur(c)}(t,e,n,i,r,o,s,l)<=a/2}Nr.prototype={constructor:Nr,_xi:0,_yi:0,_x0:0,_y0:0,_ux:0,_uy:0,_len:0,_lineDash:null,_dashOffset:0,_dashIdx:0,_dashSum:0,setScale:function(t,e,n){this._ux=jr((n=n||0)/ke/t)||0,this._uy=jr(n/ke/e)||0},getContext:function(){return this._ctx},beginPath:function(t){return(this._ctx=t)&&t.beginPath(),t&&(this.dpr=t.dpr),this._saveData&&(this._len=0),this._lineDash&&(this._lineDash=null,this._dashOffset=0),this},moveTo:function(t,e){return this.addData(Br.M,t,e),this._ctx&&this._ctx.moveTo(t,e),this._x0=t,this._y0=e,this._xi=t,this._yi=e,this},lineTo:function(t,e){var n=jr(t-this._xi)>this._ux||jr(e-this._yi)>this._uy||this._len<5;return this.addData(Br.L,t,e),this._ctx&&n&&(this._needsDash()?this._dashedLineTo(t,e):this._ctx.lineTo(t,e)),n&&(this._xi=t,this._yi=e),this},bezierCurveTo:function(t,e,n,i,r,o){return this.addData(Br.C,t,e,n,i,r,o),this._ctx&&(this._needsDash()?this._dashedBezierTo(t,e,n,i,r,o):this._ctx.bezierCurveTo(t,e,n,i,r,o)),this._xi=r,this._yi=o,this},quadraticCurveTo:function(t,e,n,i){return this.addData(Br.Q,t,e,n,i),this._ctx&&(this._needsDash()?this._dashedQuadraticTo(t,e,n,i):this._ctx.quadraticCurveTo(t,e,n,i)),this._xi=n,this._yi=i,this},arc:function(t,e,n,i,r,o){return this.addData(Br.A,t,e,n,n,i,r-i,0,o?0:1),this._ctx&&this._ctx.arc(t,e,n,i,r,o),this._xi=Ur(r)*n+t,this._yi=qr(r)*n+e,this},arcTo:function(t,e,n,i,r){return this._ctx&&this._ctx.arcTo(t,e,n,i,r),this},rect:function(t,e,n,i){return this._ctx&&this._ctx.rect(t,e,n,i),this.addData(Br.R,t,e,n,i),this},closePath:function(){this.addData(Br.Z);var t=this._ctx,e=this._x0,n=this._y0;return t&&(this._needsDash()&&this._dashedLineTo(e,n),t.closePath()),this._xi=e,this._yi=n,this},fill:function(t){t&&t.fill(),this.toStatic()},stroke:function(t){t&&t.stroke(),this.toStatic()},setLineDash:function(t){if(t instanceof Array){this._lineDash=t;for(var e=this._dashIdx=0,n=0;n<t.length;n++)e+=t[n];this._dashSum=e}return this},setLineDashOffset:function(t){return this._dashOffset=t,this},len:function(){return this._len},setData:function(t){var e=t.length;this.data&&this.data.length===e||!Zr||(this.data=new Float32Array(e));for(var n=0;n<e;n++)this.data[n]=t[n];this._len=e},appendPath:function(t){for(var e=(t=t instanceof Array?t:[t]).length,n=0,i=this._len,r=0;r<e;r++)n+=t[r].len();for(Zr&&this.data instanceof Float32Array&&(this.data=new Float32Array(i+n)),r=0;r<e;r++)for(var o=t[r].data,a=0;a<o.length;a++)this.data[i++]=o[a];this._len=i},addData:function(t){if(this._saveData){var e=this.data;this._len+arguments.length>e.length&&(this._expandData(),e=this.data);for(var n=0;n<arguments.length;n++)e[this._len++]=arguments[n];this._prevCmd=t}},_expandData:function(){if(!(this.data instanceof Array)){for(var t=[],e=0;e<this._len;e++)t[e]=this.data[e];this.data=t}},_needsDash:function(){return this._lineDash},_dashedLineTo:function(t,e){var n,i,r=this._dashSum,o=this._dashOffset,a=this._lineDash,s=this._ctx,l=this._xi,h=this._yi,u=t-l,c=e-h,d=Yr(u*u+c*c),f=l,p=h,g=a.length;for(o<0&&(o=r+o),f-=(o%=r)*(u/=d),p-=o*(c/=d);0<u&&f<=t||u<0&&t<=f||0===u&&(0<c&&p<=e||c<0&&e<=p);)f+=u*(n=a[i=this._dashIdx]),p+=c*n,this._dashIdx=(i+1)%g,0<u&&f<l||u<0&&l<f||0<c&&p<h||c<0&&h<p||s[i%2?"moveTo":"lineTo"]((0<=u?Gr:Xr)(f,t),(0<=c?Gr:Xr)(p,e));this._dashOffset=-Yr((u=f-t)*u+(c=p-e)*c)},_dashedBezierTo:function(t,e,n,i,r,o){var a,s,l,h,u,c=this._dashSum,d=this._dashOffset,f=this._lineDash,p=this._ctx,g=this._xi,m=this._yi,y=yr,v=0,_=this._dashIdx,x=f.length,w=0;for(d<0&&(d=c+d),d%=c,a=0;a<1;a+=.1)s=y(g,t,n,r,a+.1)-y(g,t,n,r,a),l=y(m,e,i,o,a+.1)-y(m,e,i,o,a),v+=Yr(s*s+l*l);for(;_<x&&!(d<(w+=f[_]));_++);for(a=(w-d)/v;a<=1;)h=y(g,t,n,r,a),u=y(m,e,i,o,a),_%2?p.moveTo(h,u):p.lineTo(h,u),a+=f[_]/v,_=(_+1)%x;_%2!=0&&p.lineTo(r,o),this._dashOffset=-Yr((s=r-h)*s+(l=o-u)*l)},_dashedQuadraticTo:function(t,e,n,i){var r=n,o=i;n=(n+2*t)/3,i=(i+2*e)/3,t=(this._xi+2*t)/3,e=(this._yi+2*e)/3,this._dashedBezierTo(t,e,n,i,r,o)},toStatic:function(){var t=this.data;t instanceof Array&&(t.length=this._len,Zr)&&(this.data=new Float32Array(t))},getBoundingRect:function(){Fr[0]=Fr[1]=Hr[0]=Hr[1]=Number.MAX_VALUE,Vr[0]=Vr[1]=Wr[0]=Wr[1]=-Number.MAX_VALUE;for(var t,e=this.data,n=0,i=0,r=0,o=0,a=0;a<e.length;){var s=e[a++];switch(1===a&&(r=n=e[a],o=i=e[a+1]),s){case Br.M:n=r=e[a++],i=o=e[a++],Hr[0]=r,Hr[1]=o,Wr[0]=r,Wr[1]=o;break;case Br.L:Er(n,i,e[a],e[a+1],Hr,Wr),n=e[a++],i=e[a++];break;case Br.C:M=b=w=l=x=_=v=y=void 0;var l,h=n,u=i,c=e[a++],d=e[a++],f=e[a++],p=e[a++],g=e[a],m=e[a+1],y=Hr,v=Wr,_=_r,x=yr,w=_(h,c,f,g,zr);for(y[0]=1/0,y[1]=1/0,v[0]=-1/0,v[1]=-1/0,l=0;l<w;l++){var b=x(h,c,f,g,zr[l]);y[0]=Cr(b,y[0]),v[0]=Tr(b,v[0])}for(w=_(u,d,p,m,Rr),l=0;l<w;l++){var M=x(u,d,p,m,Rr[l]);y[1]=Cr(M,y[1]),v[1]=Tr(M,v[1])}y[0]=Cr(h,y[0]),v[0]=Tr(h,v[0]),y[0]=Cr(g,y[0]),v[0]=Tr(g,v[0]),y[1]=Cr(u,y[1]),v[1]=Tr(u,v[1]),y[1]=Cr(m,y[1]),v[1]=Tr(m,v[1]),n=e[a++],i=e[a++];break;case Br.Q:_=n,B=i,A=e[a++],T=e[a++],D=e[a],S=e[a+1],I=Hr,L=Wr,t=k=t=C=void 0,C=wr,t=Tr(Cr((k=Mr)(_,A,D),1),0),k=Tr(Cr(k(B,T,S),1),0),A=C(_,A,D,t),t=C(B,T,S,k),I[0]=Cr(_,D,A),I[1]=Cr(B,S,t),L[0]=Tr(_,D,A),L[1]=Tr(B,S,t),n=e[a++],i=e[a++];break;case Br.A:var S,C=e[a++],T=e[a++],k=e[a++],I=e[a++],D=e[a++],A=e[a++]+D,L=(a+=1,1-e[a++]),O=(1===a&&(r=Ur(D)*k+C,o=qr(D)*I+T),G=S=W=H=V=F=B=N=R=O=void 0,C),P=T,E=k,z=I,R=D,N=A,B=L,F=Hr,V=Wr,H=ht,W=ut;if((S=Math.abs(R-N))%Dr<1e-4&&1e-4<S)F[0]=O-E,F[1]=P-z,V[0]=O+E,V[1]=P+z;else{Ar[0]=Ir(R)*E+O,Ar[1]=kr(R)*z+P,Lr[0]=Ir(N)*E+O,Lr[1]=kr(N)*z+P,H(F,Ar,Lr),W(V,Ar,Lr),(R%=Dr)<0&&(R+=Dr),(N%=Dr)<0&&(N+=Dr),N<R&&!B?N+=Dr:R<N&&B&&(R+=Dr),B&&(S=N,N=R,R=S);for(var G=0;G<N;G+=Math.PI/2)R<G&&(Or[0]=Ir(G)*E+O,Or[1]=kr(G)*z+P,H(F,Or,F),W(V,Or,V))}n=Ur(A)*k+C,i=qr(A)*I+T;break;case Br.R:Er(r=n=e[a++],o=i=e[a++],r+e[a++],o+e[a++],Hr,Wr);break;case Br.Z:n=r,i=o}ht(Fr,Fr,Hr),ut(Vr,Vr,Wr)}return 0===a&&(Fr[0]=Fr[1]=Vr[0]=Vr[1]=0),new Be(Fr[0],Fr[1],Vr[0]-Fr[0],Vr[1]-Fr[1])},rebuildPath:function(t){for(var e,n,i,r,o=this.data,a=this._ux,s=this._uy,l=this._len,h=0;h<l;){var u=o[h++];switch(1===h&&(e=i=o[h],n=r=o[h+1]),u){case Br.M:e=i=o[h++],n=r=o[h++],t.moveTo(i,r);break;case Br.L:c=o[h++],d=o[h++],(jr(c-i)>a||jr(d-r)>s||h===l-1)&&(t.lineTo(c,d),i=c,r=d);break;case Br.C:t.bezierCurveTo(o[h++],o[h++],o[h++],o[h++],o[h++],o[h++]),i=o[h-2],r=o[h-1];break;case Br.Q:t.quadraticCurveTo(o[h++],o[h++],o[h++],o[h++]),i=o[h-2],r=o[h-1];break;case Br.A:var c=o[h++],d=o[h++],f=o[h++],p=o[h++],g=o[h++],m=o[h++],y=o[h++],v=o[h++],_=p<f?f:p,x=p<f?1:f/p,w=p<f?p/f:1;m=g+m,.001<Math.abs(f-p)?(t.translate(c,d),t.rotate(y),t.scale(x,w),t.arc(0,0,_,g,m,1-v),t.scale(1/x,1/w),t.rotate(-y),t.translate(-c,-d)):t.arc(c,d,_,g,m,1-v),1===h&&(e=Ur(g)*f+c,n=qr(g)*p+d),i=Ur(m)*f+c,r=qr(m)*p+d;break;case Br.R:e=i=o[h],n=r=o[h+1],t.rect(o[h++],o[h++],o[h++],o[h++]);break;case Br.Z:t.closePath(),i=e,r=n}}}},Nr.CMD=Br;var Jr=2*Math.PI;function to(t){return(t%=Jr)<0&&(t+=Jr),t}var eo=2*Math.PI;function no(t,e,n,i,r,o){var a;return e<o&&i<o||o<e&&o<i||i===e?0:(a=i<e?1:-1,1!=(o=(o-e)/(i-e))&&0!=o||(a=i<e?.5:-.5),(i=o*(n-t)+t)===r?1/0:r<i?a:0)}var io=Nr.CMD,ro=2*Math.PI,oo=[-1,-1,-1],ao=[-1,-1];function so(t,e,n,i,r,o,a,s,l,h){if(e<h&&i<h&&o<h&&s<h||h<e&&h<i&&h<o&&h<s)return 0;p=oo,f=(f=s)+3*((c=i)-(d=o))-(u=e),y=(d=3*(d-2*c+u))*(c=3*(c-u))-9*f*(u-=h=h),u=c*c-3*d*u,v=0,gr(h=d*d-3*f*c)&&gr(y)?gr(d)?p[0]=0:0<=(g=-c/d)&&g<=1&&(p[v++]=g):gr(c=y*y-4*h*u)?(m=-(u=y/h)/2,0<=(g=-d/f+u)&&g<=1&&(p[v++]=g),0<=m&&m<=1&&(p[v++]=m)):0<c?(c=h*d+1.5*f*(-y-(u=ur(c))),0<=(g=(-d-((u=(u=h*d+1.5*f*(-y+u))<0?-hr(-u,1/3):hr(u,1/3))+(c=c<0?-hr(-c,1/3):hr(c,1/3))))/(3*f))&&g<=1&&(p[v++]=g)):(u=(2*h*d-3*f*y)/(2*ur(h*h*h)),c=Math.acos(u)/3,g=(-d-2*(y=ur(h))*(u=Math.cos(c)))/(3*f),m=(-d+y*(u+cr*Math.sin(c)))/(3*f),h=(-d+y*(u-cr*Math.sin(c)))/(3*f),0<=g&&g<=1&&(p[v++]=g),0<=m&&m<=1&&(p[v++]=m),0<=h&&h<=1&&(p[v++]=h));var u,c,d,f,p,g,m,y,v,_=v;if(0===_)return 0;for(var x,w,b=0,M=-1,S=0;S<_;S++){var C=oo[S],T=0===C||1===C?.5:1;yr(t,n,r,a,C)<l||(M<0&&(M=_r(e,i,o,s,ao),ao[1]<ao[0]&&1<M&&(w=void 0,w=ao[0],ao[0]=ao[1],ao[1]=w),w=yr(e,i,o,s,ao[0]),1<M)&&(x=yr(e,i,o,s,ao[1])),2===M?C<ao[0]?b+=w<e?T:-T:C<ao[1]?b+=x<w?T:-T:b+=s<x?T:-T:C<ao[0]?b+=w<e?T:-T:b+=s<w?T:-T)}return b}function lo(t,e,n,i,r,o,a,s){if(e<s&&i<s&&o<s||s<e&&s<i&&s<o)return 0;c=oo,u=(l=e)-2*(h=i)+(u=o),h=2*(h-l),l-=s=s,s=0,gr(u)?mr(h)&&0<=(d=-l/h)&&d<=1&&(c[s++]=d):gr(l=h*h-4*u*l)?0<=(d=-h/(2*u))&&d<=1&&(c[s++]=d):0<l&&(f=(-h-(l=ur(l)))/(2*u),0<=(d=(-h+l)/(2*u))&&d<=1&&(c[s++]=d),0<=f)&&f<=1&&(c[s++]=f);var l,h,u,c,d,f,p=s;if(0===p)return 0;var g=Mr(e,i,o);if(0<=g&&g<=1){for(var m=0,y=wr(e,i,o,g),v=0;v<p;v++){var _=0===oo[v]||1===oo[v]?.5:1;wr(t,n,r,oo[v])<a||(oo[v]<g?m+=y<e?_:-_:m+=o<y?_:-_)}return m}return _=0===oo[0]||1===oo[0]?.5:1,wr(t,n,r,oo[0])<a?0:o<e?_:-_}function ho(t,e,n,i,r){for(var o,a,s=0,l=0,h=0,u=0,c=0,d=0;d<t.length;){var f=t[d++];switch(f===io.M&&1<d&&(n||(s+=no(l,h,u,c,i,r))),1===d&&(u=l=t[d],c=h=t[d+1]),f){case io.M:l=u=t[d++],h=c=t[d++];break;case io.L:if(n){if($r(l,h,t[d],t[d+1],e,i,r))return!0}else s+=no(l,h,t[d],t[d+1],i,r)||0;l=t[d++],h=t[d++];break;case io.C:if(n){if(Kr(l,h,t[d++],t[d++],t[d++],t[d++],t[d],t[d+1],e,i,r))return!0}else s+=so(l,h,t[d++],t[d++],t[d++],t[d++],t[d],t[d+1],i,r)||0;l=t[d++],h=t[d++];break;case io.Q:if(n){if(Qr(l,h,t[d++],t[d++],t[d],t[d+1],e,i,r))return!0}else s+=lo(l,h,t[d++],t[d++],t[d],t[d+1],i,r)||0;l=t[d++],h=t[d++];break;case io.A:var p=t[d++],g=t[d++],m=t[d++],y=t[d++],v=t[d++],_=t[d++],x=(d+=1,1-t[d++]),w=Math.cos(v)*m+p,b=Math.sin(v)*y+g,M=(1<d?s+=no(l,h,w,b,i,r):(u=w,c=b),(i-p)*y/m+p);if(n){if(function(t,e,n,i,r,o,a,s,l){if(0!==a)return a=a,s-=t,l-=e,!(n<(t=Math.sqrt(s*s+l*l))-a||t+a<n)&&(Math.abs(i-r)%eo<1e-4||((r=o?(e=i,i=to(r),to(e)):(i=to(i),to(r)))<i&&(r+=eo),(t=Math.atan2(l,s))<0&&(t+=eo),i<=t&&t<=r)||i<=t+eo&&t+eo<=r)}(p,g,y,v,v+_,x,e,M,r))return!0}else s+=function(t,e,n,i,r,o,a,s){if(n<(s-=e)||s<-n)return 0;if(e=Math.sqrt(n*n-s*s),oo[0]=-e,oo[1]=e,(n=Math.abs(i-r))<1e-4)return 0;if(n%ro<1e-4)return r=ro,u=o?1:-1,a>=oo[i=0]+t&&a<=oo[1]+t?u:0;(r=o?(e=i,i=to(r),to(e)):(i=to(i),to(r)))<i&&(r+=ro);for(var l=0,h=0;h<2;h++){var u,c=oo[h];a<c+t&&(u=o?1:-1,i<=(c=(c=Math.atan2(s,c))<0?ro+c:c)&&c<=r||i<=c+ro&&c+ro<=r)&&(l+=u=c>Math.PI/2&&c<1.5*Math.PI?-u:u)}return l}(p,g,y,v,v+_,x,M,r);l=Math.cos(v+_)*m+p,h=Math.sin(v+_)*y+g;break;case io.R:if(u=l=t[d++],c=h=t[d++],w=u+t[d++],b=c+t[d++],n){if($r(u,c,w,c,e,i,r)||$r(w,c,w,b,e,i,r)||$r(w,b,u,b,e,i,r)||$r(u,b,u,c,e,i,r))return!0}else s=(s+=no(w,c,w,b,i,r))+no(u,b,u,c,i,r);break;case io.Z:if(n){if($r(l,h,u,c,e,i,r))return!0}else s+=no(l,h,u,c,i,r);l=u,h=c}}return n||(o=h,a=c,Math.abs(o-a)<1e-4)||(s+=no(l,h,u,c,i,r)||0),0!==s}var uo=sn.prototype.getCanvasPattern,co=Math.abs,fo=new Nr(!0);function po(t){ii.call(this,t),this.path=null}po.prototype={constructor:po,type:"path",__dirtyPath:!0,strokeContainThreshold:5,segmentIgnoreThreshold:0,subPixelOptimize:!1,brush:function(t,e){var n,i=this.style,r=this.path||fo,o=i.hasStroke(),a=i.hasFill(),s=i.fill,l=i.stroke,h=a&&!!s.colorStops,u=o&&!!l.colorStops,c=a&&!!s.image,d=o&&!!l.image,f=(i.bind(t,this,e),this.setTransform(t),this.__dirty&&(h&&(f=f||this.getBoundingRect(),this._fillGradient=i.getGradient(t,s,f)),u)&&(f=f||this.getBoundingRect(),this._strokeGradient=i.getGradient(t,l,f)),h?t.fillStyle=this._fillGradient:c&&(t.fillStyle=uo.call(s,t)),u?t.strokeStyle=this._strokeGradient:d&&(t.strokeStyle=uo.call(l,t)),e=i.lineDash,i.lineDashOffset);h=!!t.setLineDash,c=this.getGlobalScale(),r.setScale(c[0],c[1],this.segmentIgnoreThreshold),this.__dirtyPath||e&&!h&&o?(r.beginPath(t),e&&!h&&(r.setLineDash(e),r.setLineDashOffset(f)),this.buildPath(r,this.shape,!1),this.path&&(this.__dirtyPath=!1)):(t.beginPath(),this.path.rebuildPath(t)),a&&(null!=i.fillOpacity?(n=t.globalAlpha,t.globalAlpha=i.fillOpacity*i.opacity,r.fill(t),t.globalAlpha=n):r.fill(t)),e&&h&&(t.setLineDash(e),t.lineDashOffset=f),o&&(null!=i.strokeOpacity?(n=t.globalAlpha,t.globalAlpha=i.strokeOpacity*i.opacity,r.stroke(t),t.globalAlpha=n):r.stroke(t)),e&&h&&t.setLineDash([]),null!=i.text&&(this.restoreTransform(t),this.drawRectText(t,this.getBoundingRect()))},buildPath:function(t,e,n){},createPathProxy:function(){this.path=new Nr},getBoundingRect:function(){var t,e,n=this._rect,i=this.style,r=!n;return r&&(t=(t=this.path)||(this.path=new Nr),this.__dirtyPath&&(t.beginPath(),this.buildPath(t,this.shape,!1)),n=t.getBoundingRect()),this._rect=n,i.hasStroke()?(t=this._rectWithStroke||(this._rectWithStroke=n.clone()),(this.__dirty||r)&&(t.copy(n),r=i.lineWidth,e=i.strokeNoScale?this.getLineScale():1,i.hasFill()||(r=Math.max(r,this.strokeContainThreshold||4)),1e-10<e)&&(t.width+=r/e,t.height+=r/e,t.x-=r/e/2,t.y-=r/e/2),t):n},contain:function(t,e){var n=this.transformCoordToLocal(t,e),i=this.getBoundingRect(),r=this.style;if(t=n[0],e=n[1],i.contain(t,e)){if(n=this.path.data,r.hasStroke()){i=r.lineWidth;var o=r.strokeNoScale?this.getLineScale():1;if(1e-10<o&&(r.hasFill()||(i=Math.max(i,this.strokeContainThreshold)),ho(n,i/o,!0,t,e)))return!0}if(r.hasFill())return ho(n,0,!1,t,e)}return!1},dirty:function(t){(t=null==t||t)&&(this.__dirtyPath=t,this._rect=null),this.__dirty=this.__dirtyText=!0,this.__zr&&this.__zr.refresh(),this.__clipTarget&&this.__clipTarget.dirty()},animateShape:function(t){return this.animate("shape",t)},attrKV:function(t,e){"shape"===t?(this.setShape(e),this.__dirtyPath=!0,this._rect=null):ii.prototype.attrKV.call(this,t,e)},setShape:function(t,e){var n=this.shape;if(n){if(z(t))for(var i in t)t.hasOwnProperty(i)&&(n[i]=t[i]);else n[t]=e;this.dirty(!0)}return this},getLineScale:function(){var t=this.transform;return t&&1e-10<co(t[0]-1)&&1e-10<co(t[3]-1)?Math.sqrt(co(t[0]*t[3]-t[2]*t[1])):1}},po.extend=function(t){function e(e){po.call(this,e),t.style&&this.style.extendFrom(t.style,!1);var n=t.shape;if(n){this.shape=this.shape||{};var i,r=this.shape;for(i in n)!r.hasOwnProperty(i)&&n.hasOwnProperty(i)&&(r[i]=n[i])}t.init&&t.init.call(this,e)}for(var n in S(e,po),t)"style"!==n&&"shape"!==n&&(e.prototype[n]=t[n]);return e},S(po,ii);var go=Nr.CMD,mo=[[],[],[]],yo=Math.sqrt,vo=Math.atan2;function _o(t,e){return(t[0]*e[1]<t[1]*e[0]?-1:1)*Math.acos(Co(t,e))}var xo=Math.sqrt,wo=Math.sin,bo=Math.cos,Mo=Math.PI,So=function(t){return Math.sqrt(t[0]*t[0]+t[1]*t[1])},Co=function(t,e){return(t[0]*e[0]+t[1]*e[1])/(So(t)*So(e))};function To(t,e,n,i,r,o,a,s,l,h,u){var c=bo(l*=Mo/180)*(t-n)/2+wo(l)*(e-i)/2,d=-1*wo(l)*(t-n)/2+bo(l)*(e-i)/2,f=c*c/(a*a)+d*d/(s*s);1<f&&(a*=xo(f),s*=xo(f)),r=(f=(r===o?-1:1)*xo((a*a*(s*s)-a*a*(d*d)-s*s*(c*c))/(a*a*(d*d)+s*s*(c*c)))||0)*a*d/s,f=f*-s*c/a,t=(t+n)/2+bo(l)*r-wo(l)*f,n=(e+i)/2+wo(l)*r+bo(l)*f,e=_o([1,0],[(c-r)/a,(d-f)/s]),r=_o(i=[(c-r)/a,(d-f)/s],c=[(-1*c-r)/a,(-1*d-f)/s]),Co(i,c)<=-1&&(r=Mo),1<=Co(i,c)&&(r=0),0===o&&0<r&&(r-=2*Mo),1===o&&r<0&&(r+=2*Mo),u.addData(h,t,n,a,s,e,r,l,o)}var ko=/([mlvhzcqtsa])([^mlvhzcqtsa]*)/gi,Io=/-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;function Do(t){ii.call(this,t)}Do.prototype={constructor:Do,type:"text",brush:function(t,e){var n=this.style,i=(this.__dirty&&Vn(n),n.fill=n.stroke=n.shadowBlur=n.shadowColor=n.shadowOffsetX=n.shadowOffsetY=null,n.text);null!=i&&(i+=""),ti(i,n)?(this.setTransform(t),Wn(this,t,i,n,null,e),this.restoreTransform(t)):t.__attrCachedBy=Ke},getBoundingRect:function(){var t,e=this.style;return this.__dirty&&Vn(e),this._rect||(e.text,(t=bn(e.text+"",e.font,e.textAlign,e.textVerticalAlign,e.textPadding,e.textLineHeight,e.rich)).x+=e.x||0,t.y+=e.y||0,$n(e.textStroke,e.textStrokeWidth)&&(e=e.textStrokeWidth,t.x-=e/2,t.y-=e/2,t.width+=e,t.height+=e),this._rect=t),this._rect}},S(Do,ii);var Ao=po.extend({type:"circle",shape:{cx:0,cy:0,r:0},buildPath:function(t,e,n){n&&t.moveTo(e.cx+e.r,e.cy),t.arc(e.cx,e.cy,e.r,0,2*Math.PI,!0)}}),Lo=[["shadowBlur",0],["shadowColor","#000"],["shadowOffsetX",0],["shadowOffsetY",0]];function Oo(t){return o.browser.ie&&11<=o.browser.version?function(){var e,n=this.__clipPaths,i=this.style;if(n)for(var r=0;r<n.length;r++){var o=n[r],a=o&&o.shape;if(o=o&&o.type,a&&("sector"===o&&a.startAngle===a.endAngle||"rect"===o&&(!a.width||!a.height))){for(var s=0;s<Lo.length;s++)Lo[s][2]=i[Lo[s][0]],i[Lo[s][0]]=Lo[s][1];e=!0;break}}if(t.apply(this,arguments),e)for(s=0;s<Lo.length;s++)i[Lo[s][0]]=Lo[s][2]}:t}var Po=po.extend({type:"sector",shape:{cx:0,cy:0,r0:0,r:0,startAngle:0,endAngle:2*Math.PI,clockwise:!0},brush:Oo(po.prototype.brush),buildPath:function(t,e){var n=e.cx,i=e.cy,r=Math.max(e.r0||0,0),o=Math.max(e.r,0),a=e.startAngle,s=e.endAngle,l=(e=e.clockwise,Math.cos(a)),h=Math.sin(a);t.moveTo(l*r+n,h*r+i),t.lineTo(l*o+n,h*o+i),t.arc(n,i,o,a,s,!e),t.lineTo(Math.cos(s)*r+n,Math.sin(s)*r+i),0!==r&&t.arc(n,i,r,s,a,e),t.closePath()}});function Eo(t,e,n,i,r,o,a){return(2*(e-n)+(t=.5*(n-t))+(i=.5*(i-e)))*a+(-3*(e-n)-2*t-i)*o+t*r+e}function zo(t,e,n){var i=e.points,r=e.smooth;if(i&&2<=i.length){if(r&&"spline"!==r)for(var o=function(t,e,n,i){var r,o,a=[],s=[],l=[],h=[];if(i){for(var u=[1/0,1/0],c=[-1/0,-1/0],d=0,f=t.length;d<f;d++)ht(u,u,t[d]),ut(c,c,t[d]);ht(u,u,i[0]),ut(c,c,i[1])}for(d=0,f=t.length;d<f;d++){var p=t[d];if(n)r=t[d?d-1:f-1],o=t[(d+1)%f];else{if(0===d||d===f-1){a.push(et(t[d]));continue}r=t[d-1],o=t[d+1]}it(s,o,r),rt(s,s,e);var g=ot(p,r),m=ot(p,o),y=g+m;0!==y&&(g/=y,m/=y),rt(l,s,-g),rt(h,s,m),y=nt([],p,l),g=nt([],p,h),i&&(ut(y,y,u),ht(y,y,c),ut(g,g,u),ht(g,g,c)),a.push(y),a.push(g)}return n&&a.push(a.shift()),a}(i,r,n,e.smoothConstraint),a=(t.moveTo(i[0][0],i[0][1]),i.length),s=0;s<(n?a:a-1);s++){var l=o[2*s],h=o[2*s+1],u=i[(s+1)%a];t.bezierCurveTo(l[0],l[1],h[0],h[1],u[0],u[1])}else{"spline"===r&&(i=function(t,e){for(var n=t.length,i=[],r=0,o=1;o<n;o++)r+=ot(t[o-1],t[o]);var a=(a=r/2)<n?n:a;for(o=0;o<a;o++){var s,l,h=o/(a-1)*(e?n:n-1),u=Math.floor(h),c=(h-=u,t[u%n]),d=(u=e?(s=t[(u-1+n)%n],l=t[(u+1)%n],t[(u+2)%n]):(s=t[0===u?u:u-1],l=t[n-2<u?n-1:u+1],t[n-3<u?n-1:u+2]),h*h),f=h*d;i.push([Eo(s[0],c[0],l[0],u[0],h,d,f),Eo(s[1],c[1],l[1],u[1],h,d,f)])}return i}(i,n)),t.moveTo(i[0][0],i[0][1]),s=1;for(var c=i.length;s<c;s++)t.lineTo(i[s][0],i[s][1])}n&&t.closePath()}}po.extend({type:"ring",shape:{cx:0,cy:0,r:0,r0:0},buildPath:function(t,e){var n=e.cx,i=e.cy,r=2*Math.PI;t.moveTo(n+e.r,i),t.arc(n,i,e.r,0,r,!1),t.moveTo(n+e.r0,i),t.arc(n,i,e.r0,0,r,!0)}}),po.extend({type:"polygon",shape:{points:null,smooth:!1,smoothConstraint:null},buildPath:function(t,e){zo(t,e,!0)}}),po.extend({type:"polyline",shape:{points:null,smooth:!1,smoothConstraint:null},style:{stroke:"#000",fill:null},buildPath:function(t,e){zo(t,e,!1)}});var Ro=Math.round;function No(t,e,n){var i;return e?((i=Ro(2*t))+Ro(e))%2==0?i/2:(i+(n?1:-1))/2:t}var Bo={},Fo=po.extend({type:"rect",shape:{r:0,x:0,y:0,width:0,height:0},buildPath:function(t,e){var n,i,r,o,a,s;this.subPixelOptimize?(n=Bo,i=e,r=this.style,i&&(o=i.x,a=i.y,s=i.width,i=i.height,n.x=o,n.y=a,n.width=s,n.height=i,r=r&&r.lineWidth)&&(n.x=No(o,r,!0),n.y=No(a,r,!0),n.width=Math.max(No(o+s,r,!1)-n.x,0===s?0:1),n.height=Math.max(No(a+i,r,!1)-n.y,0===i?0:1)),o=Bo.x,s=Bo.y,a=Bo.width,r=Bo.height,Bo.r=e.r,e=Bo):(o=e.x,s=e.y,a=e.width,r=e.height),e.r?Pn(t,e):t.rect(o,s,a,r),t.closePath()}}),Vo={},Ho=po.extend({type:"line",shape:{x1:0,y1:0,x2:0,y2:0,percent:1},style:{stroke:"#000",fill:null},buildPath:function(t,e){var n,i,r,o,a=(this.subPixelOptimize?(a=Vo,n=e,i=this.style,n&&(r=n.x1,o=n.x2,s=n.y1,n=n.y2,a.x1=r,a.x2=o,a.y1=s,a.y2=n,i=i&&i.lineWidth)&&(Ro(2*r)===Ro(2*o)&&(a.x1=a.x2=No(r,i,!0)),Ro(2*s)===Ro(2*n))&&(a.y1=a.y2=No(s,i,!0)),o=Vo.x1,r=Vo.y1,n=Vo.x2,Vo):(o=e.x1,r=e.y1,n=e.x2,e)).y2,s=e.percent;0!==s&&(t.moveTo(o,r),s<1&&(n=o*(1-s)+n*s,a=r*(1-s)+a*s),t.lineTo(n,a))},pointAt:function(t){var e=this.shape;return[e.x1*(1-t)+e.x2*t,e.y1*(1-t)+e.y2*t]}}),Wo=[];function Go(t,e,n){var i=t.cpx2,r=t.cpy2;return null===i||null===r?[(n?vr:yr)(t.x1,t.cpx1,t.cpx2,t.x2,e),(n?vr:yr)(t.y1,t.cpy1,t.cpy2,t.y2,e)]:[(n?br:wr)(t.x1,t.cpx1,t.x2,e),(n?br:wr)(t.y1,t.cpy1,t.y2,e)]}function Xo(t){this.colorStops=t||[]}function Uo(t,e,n,i,r,o){this.x=null==t?0:t,this.y=null==e?0:e,this.x2=null==n?1:n,this.y2=null==i?0:i,this.type="linear",this.global=o||!1,Xo.call(this,r)}function qo(t,e,n,i,r){this.x=null==t?.5:t,this.y=null==e?.5:e,this.r=null==n?.5:n,this.type="radial",this.global=r||!1,Xo.call(this,i)}po.extend({type:"bezier-curve",shape:{x1:0,y1:0,x2:0,y2:0,cpx1:0,cpy1:0,percent:1},style:{stroke:"#000",fill:null},buildPath:function(t,e){var n=e.x1,i=e.y1,r=e.x2,o=e.y2,a=e.cpx1,s=e.cpy1,l=e.cpx2,h=e.cpy2;0!==(e=e.percent)&&(t.moveTo(n,i),null==l||null==h?(e<1&&(Sr(n,a,r,e,Wo),a=Wo[1],r=Wo[2],Sr(i,s,o,e,Wo),s=Wo[1],o=Wo[2]),t.quadraticCurveTo(a,s,r,o)):(e<1&&(xr(n,a,l,r,e,Wo),a=Wo[1],l=Wo[2],r=Wo[3],xr(i,s,h,o,e,Wo),s=Wo[1],h=Wo[2],o=Wo[3]),t.bezierCurveTo(a,s,l,h,r,o)))},pointAt:function(t){return Go(this.shape,t,!1)},tangentAt:function(t){return function(t,e){n=e;var n=Math.sqrt(n[0]*n[0]+n[1]*n[1]);return 0===n?(t[0]=0,t[1]=0):(t[0]=e[0]/n,t[1]=e[1]/n),t}(t=Go(this.shape,t,!0),t)}});var Yo=po.extend({type:"arc",shape:{cx:0,cy:0,r:0,startAngle:0,endAngle:2*Math.PI,clockwise:!0},style:{stroke:"#000",fill:null},buildPath:function(t,e){var n=e.cx,i=e.cy,r=Math.max(e.r,0),o=e.startAngle,a=e.endAngle,s=(e=e.clockwise,Math.cos(o)),l=Math.sin(o);t.moveTo(s*r+n,l*r+i),t.arc(n,i,r,o,a,!e)}});function jo(t){ii.call(this,t),this._displayables=[],this._temporaryDisplayables=[],this._cursor=0,this.notClear=!0}po.extend({type:"compound",shape:{paths:null},_updatePathDirty:function(){for(var t=this.__dirtyPath,e=this.shape.paths,n=0;n<e.length;n++)t=t||e[n].__dirtyPath;this.__dirtyPath=t,this.__dirty=this.__dirty||t},beforeBrush:function(){this._updatePathDirty();for(var t=this.shape.paths||[],e=this.getGlobalScale(),n=0;n<t.length;n++)t[n].path||t[n].createPathProxy(),t[n].path.setScale(e[0],e[1],t[n].segmentIgnoreThreshold)},buildPath:function(t,e){for(var n=e.paths||[],i=0;i<n.length;i++)n[i].buildPath(t,n[i].shape,!0)},afterBrush:function(){for(var t=this.shape.paths||[],e=0;e<t.length;e++)t[e].__dirtyPath=!1},getBoundingRect:function(){return this._updatePathDirty(),po.prototype.getBoundingRect.call(this)}}),Xo.prototype={constructor:Xo,addColorStop:function(t,e){this.colorStops.push({offset:t,color:e})}},Uo.prototype={constructor:Uo},S(Uo,Xo),qo.prototype={constructor:qo},S(qo,Xo),jo.prototype.incremental=!0,jo.prototype.clearDisplaybles=function(){this._displayables=[],this._temporaryDisplayables=[],this._cursor=0,this.dirty(),this.notClear=!1},jo.prototype.addDisplayable=function(t,e){(e?this._temporaryDisplayables:this._displayables).push(t),this.dirty()},jo.prototype.addDisplayables=function(t,e){e=e||!1;for(var n=0;n<t.length;n++)this.addDisplayable(t[n],e)},jo.prototype.eachPendingDisplayable=function(t){for(var e=this._cursor;e<this._displayables.length;e++)t&&t(this._displayables[e]);for(e=0;e<this._temporaryDisplayables.length;e++)t&&t(this._temporaryDisplayables[e])},jo.prototype.update=function(){this.updateTransform();for(var t=this._cursor;t<this._displayables.length;t++)(e=this._displayables[t]).parent=this,e.update(),e.parent=null;var e;for(t=0;t<this._temporaryDisplayables.length;t++)(e=this._temporaryDisplayables[t]).parent=this,e.update(),e.parent=null},jo.prototype.brush=function(t,e){for(var n=this._cursor;n<this._displayables.length;n++)(i=this._displayables[n]).beforeBrush&&i.beforeBrush(t),i.brush(t,n===this._cursor?null:this._displayables[n-1]),i.afterBrush&&i.afterBrush(t);var i;for(this._cursor=n,n=0;n<this._temporaryDisplayables.length;n++)(i=this._temporaryDisplayables[n]).beforeBrush&&i.beforeBrush(t),i.brush(t,0===n?null:this._temporaryDisplayables[n-1]),i.afterBrush&&i.afterBrush(t);this._temporaryDisplayables=[],this.notClear=!0};var Zo=[],$o=(jo.prototype.getBoundingRect=function(){if(!this._rect){for(var t=new Be(1/0,1/0,-1/0,-1/0),e=0;e<this._displayables.length;e++){var n=this._displayables[e],i=n.getBoundingRect().clone();n.needLocalTransform()&&i.applyTransform(n.getLocalTransform(Zo)),t.union(i)}this._rect=t}return this._rect},jo.prototype.contain=function(t,e){var n=this.transformCoordToLocal(t,e);if(this.getBoundingRect().contain(n[0],n[1]))for(var i=0;i<this._displayables.length;i++)if(this._displayables[i].contain(t,e))return!0;return!1},S(jo,ii),{}),Ko="emphasis",Qo=1,Jo={};function ta(t){return po.extend(t)}function ea(t,e){e=e.width/e.height;var n=t.height*e;return e=n<=t.width?t.height:(n=t.width)/e,{x:t.x+t.width/2-n/2,y:t.y+t.height/2-e/2,width:n,height:e}}function na(t){return null!=t&&"none"!==t}var ia=K(),ra=0;function oa(t){var e=t.__hoverStl;if(e&&!t.__highlighted){var n=t.__zr,i=t.useHoverLayer&&n&&"canvas"===n.painter.type;if(t.__highlighted=i?"layer":"plain",!(t.isGroup||!n&&t.useHoverLayer)){var r=t,o=t.style;if(_a(o=i?(r=n.addHover(t)).style:o),!i&&(n=r).__hoverStlDirty){n.__hoverStlDirty=!1;var a=n.__hoverStl;if(a){var s,l=n.__cachedNormalStl={},h=(n.__cachedNormalZ2=n.z2,n.style);for(s in a)null!=a[s]&&(l[s]=h[s]);l.fill=h.fill,l.stroke=h.stroke}else n.__cachedNormalStl=n.__cachedNormalZ2=null}o.extendFrom(e),aa(o,e,"fill"),aa(o,e,"stroke"),va(o),i||(t.dirty(!1),t.z2+=1)}}}function aa(t,e,n){!na(e[n])&&na(t[n])&&(t[n]=function(t){var e;return"string"!=typeof t?t:((e=ia.get(t))||(e=function(t,e){var n=de(t);if(n){for(var i=0;i<3;i++)n[i]=1.1*n[i]|0,255<n[i]?n[i]=255:t[i]<0&&(n[i]=0);return pe(n,4===n.length?"rgba":"rgb")}}(t),ra<1e4&&(ia.set(t,e),ra++)),e)}(t[n]))}function sa(t){var e,n=t.__highlighted;n&&(t.__highlighted=!1,t.isGroup||("layer"===n?t.__zr&&t.__zr.removeHover(t):(n=t.style,(e=t.__cachedNormalStl)&&(_a(n),t.setStyle(e),va(n)),null!=(e=t.__cachedNormalZ2)&&t.z2-e==1&&(t.z2=e))))}function la(t,e,n){var i,r="normal",o="normal";t.__highlighted&&(r=Ko,i=!0),e(t,n),t.__highlighted&&(o=Ko,i=!0),t.isGroup&&t.traverse((function(t){t.isGroup||e(t,n)})),i&&t.__highDownOnUpdate&&t.__highDownOnUpdate(r,o)}function ha(t,e){e=t.__hoverStl=!1!==e&&(t.hoverStyle||e||{}),t.__hoverStlDirty=!0,t.__highlighted&&(t.__cachedNormalStl=null,sa(t),oa(t))}function ua(t){pa(this,t)||this.__highByOuter||la(this,oa)}function ca(t){pa(this,t)||this.__highByOuter||la(this,sa)}function da(t){this.__highByOuter|=1<<(t||0),la(this,oa)}function fa(t){(this.__highByOuter&=~(1<<(t||0)))||la(this,sa)}function pa(t,e){return t.__highDownSilentOnTouch&&e.zrByTouch}function ga(t,e,n,i,r){var o=t,a=e,s=i,l=r;(s=s||$o).isRectText&&(s.getTextPosition?c=s.getTextPosition(a,l):"outside"===(c=a.getShallow("position")||(l?null:"inside"))&&(c="top"),o.textPosition=c,o.textOffset=a.getShallow("offset"),null!=(c=a.getShallow("rotate"))&&(c*=Math.PI/180),o.textRotation=c,o.textDistance=H(a.getShallow("distance"),l?null:5));var h,u,c=a.ecModel,d=c&&c.option.textStyle,f=function(t){for(var e;t&&t!==t.ecModel;){var n=(t.option||$o).rich;if(n)for(var i in e=e||{},n)n.hasOwnProperty(i)&&(e[i]=1);t=t.parentModel}return e}(a);if(f)for(var p in h={},f)f.hasOwnProperty(p)&&(u=a.getModel(["rich",p]),ma(h[p]={},u,d,s,l));o.rich=h,ma(o,a,d,s,l,!0),s.forceRich&&!s.textStyle&&(s.textStyle={}),n&&_(t,n)}function ma(t,e,n,i,r,o){n=!r&&n||$o,t.textFill=ya(e.getShallow("color"),i)||n.color,t.textStroke=ya(e.getShallow("textBorderColor"),i)||n.textBorderColor,t.textStrokeWidth=H(e.getShallow("textBorderWidth"),n.textBorderWidth),r||(o&&(t.insideRollbackOpt=i,va(t)),null==t.textFill&&(t.textFill=i.autoColor)),t.fontStyle=e.getShallow("fontStyle")||n.fontStyle,t.fontWeight=e.getShallow("fontWeight")||n.fontWeight,t.fontSize=e.getShallow("fontSize")||n.fontSize,t.fontFamily=e.getShallow("fontFamily")||n.fontFamily,t.textAlign=e.getShallow("align"),t.textVerticalAlign=e.getShallow("verticalAlign")||e.getShallow("baseline"),t.textLineHeight=e.getShallow("lineHeight"),t.textWidth=e.getShallow("width"),t.textHeight=e.getShallow("height"),t.textTag=e.getShallow("tag"),o&&i.disableBox||(t.textBackgroundColor=ya(e.getShallow("backgroundColor"),i),t.textPadding=e.getShallow("padding"),t.textBorderColor=ya(e.getShallow("borderColor"),i),t.textBorderWidth=e.getShallow("borderWidth"),t.textBorderRadius=e.getShallow("borderRadius"),t.textBoxShadowColor=e.getShallow("shadowColor"),t.textBoxShadowBlur=e.getShallow("shadowBlur"),t.textBoxShadowOffsetX=e.getShallow("shadowOffsetX"),t.textBoxShadowOffsetY=e.getShallow("shadowOffsetY")),t.textShadowColor=e.getShallow("textShadowColor")||n.textShadowColor,t.textShadowBlur=e.getShallow("textShadowBlur")||n.textShadowBlur,t.textShadowOffsetX=e.getShallow("textShadowOffsetX")||n.textShadowOffsetX,t.textShadowOffsetY=e.getShallow("textShadowOffsetY")||n.textShadowOffsetY}function ya(t,e){return"auto"!==t?t:e&&e.autoColor?e.autoColor:null}function va(t){var e,n,i,r=t.textPosition,o=t.insideRollbackOpt;o&&null==t.textFill&&(n=o.autoColor,i=o.isRectText,i=!(o=!1!==(o=o.useInsideStyle)&&(!0===o||i&&r&&"string"==typeof r&&0<=r.indexOf("inside")))&&null!=n,(o||i)&&(e={textFill:t.textFill,textStroke:t.textStroke,textStrokeWidth:t.textStrokeWidth}),o&&(t.textFill="#fff",null==t.textStroke)&&(t.textStroke=n,null==t.textStrokeWidth)&&(t.textStrokeWidth=2),i)&&(t.textFill=n),t.insideRollback=e}function _a(t){var e=t.insideRollback;e&&(t.textFill=e.textFill,t.textStroke=e.textStroke,t.textStrokeWidth=e.textStrokeWidth,t.insideRollback=null)}function xa(t,e,n,i,r,o){var a,s;"function"==typeof r&&(o=r,r=null),i&&i.isAnimationEnabled()&&(a=i.getShallow("animationDuration"+(t=t?"Update":"")),s=i.getShallow("animationEasing"+t),"function"==typeof(t=i.getShallow("animationDelay"+t))&&(t=t(r,i.getAnimationDelayParams?i.getAnimationDelayParams(e,r):null)),0<(a="function"==typeof a?a(r):a))?e.animateTo(n,a,t||0,s,o,!!o):(e.stopAnimation(),e.attr(n),o&&o())}function wa(t,e,n,i,r){xa(!0,t,e,n,i,r)}function ba(t,e,n,i,r){xa(!1,t,e,n,i,r)}var Ma=["textStyle","color"],Sa={getTextColor:function(t){var e=this.ecModel;return this.getShallow("color")||(!t&&e?e.get(Ma):null)},getFont:function(){return t={fontStyle:this.getShallow("fontStyle"),fontWeight:this.getShallow("fontWeight"),fontSize:this.getShallow("fontSize"),fontFamily:this.getShallow("fontFamily")},e=(e=this.ecModel)&&e.getModel("textStyle"),q([t.fontStyle||e&&e.getShallow("fontStyle")||"",t.fontWeight||e&&e.getShallow("fontWeight")||"",(t.fontSize||e&&e.getShallow("fontSize")||12)+"px",t.fontFamily||e&&e.getShallow("fontFamily")||"sans-serif"].join(" "));var t,e},getTextRect:function(t){return bn(t,this.getFont(),this.getShallow("align"),this.getShallow("verticalAlign")||this.getShallow("baseline"),this.getShallow("padding"),this.getShallow("lineHeight"),this.getShallow("rich"),this.getShallow("truncateText"))}},Ca=or([["fill","color"],["stroke","borderColor"],["lineWidth","borderWidth"],["opacity"],["shadowBlur"],["shadowOffsetX"],["shadowOffsetY"],["shadowColor"],["textPosition"],["textAlign"]]),Ta={getItemStyle:function(t,e){return t=Ca(this,t,e),(e=this.getBorderLineDash())&&(t.lineDash=e),t},getBorderLineDash:function(){var t=this.get("borderType");return"solid"===t||null==t?null:"dashed"===t?[5,5]:[1,1]}},ka=C,Ia=qi();function Da(t,e,n){this.parentModel=e,this.ecModel=n,this.option=t}function Aa(t,e,n){for(var i=0;i<e.length&&(!e[i]||null!=(t=t&&"object"==l(t)?t[e[i]]:null));i++);return null==t&&n?n.get(e):t}function La(t,e){var n=Ia(t).getParent;return n?n.call(t,e):t.parentModel}Da.prototype={constructor:Da,init:null,mergeOption:function(t){v(this.option,t,!0)},get:function(t,e){return null==t?this.option:Aa(this.option,this.parsePath(t),!e&&La(this,t))},getShallow:function(t,e){var n=this.option;return n=null==n?n:n[t],e=!e&&La(this,t),null==n&&e?e.getShallow(t):n},getModel:function(t,e){var n;return new Da(null==t?this.option:Aa(this.option,t=this.parsePath(t)),e=e||(n=La(this,t))&&n.getModel(t),this.ecModel)},isEmpty:function(){return null==this.option},restoreData:function(){},clone:function(){return new this.constructor(y(this.option))},setReadOnly:function(t){},parsePath:function(t){return"string"==typeof t?t.split("."):t},customizeGetParent:function(t){Ia(this).getParent=t},isAnimationEnabled:function(){if(!o.node)return null!=this.option.animation?!!this.option.animation:this.parentModel?this.parentModel.isAnimationEnabled():void 0}},Ji(Da),er(Da),ka(Da,wi),ka(Da,lr),ka(Da,Sa),ka(Da,Ta);var Oa=0;function Pa(t){return[t||"",Oa++,Math.random().toFixed(5)].join("_")}function Ea(t,e,n,i){var r=e[1]-e[0],o=n[1]-n[0];if(0==r)return 0==o?n[0]:(n[0]+n[1])/2;if(i)if(0<r){if(t<=e[0])return n[0];if(t>=e[1])return n[1]}else{if(t>=e[0])return n[0];if(t<=e[1])return n[1]}else{if(t===e[0])return n[0];if(t===e[1])return n[1]}return(t-e[0])/r*o+n[0]}function za(t,e){switch(t){case"center":case"middle":t="50%";break;case"left":case"top":t="0%";break;case"right":case"bottom":t="100%"}return"string"==typeof t?t.replace(/^\s+|\s+$/g,"").match(/%$/)?parseFloat(t)/100*e:parseFloat(t):null==t?NaN:+t}function Ra(t,e,n){return null==e&&(e=10),e=Math.min(Math.max(0,e),20),t=(+t).toFixed(e),n?t:+t}function Na(t){var e=(t=t.toString()).indexOf("e");return 0<e?(e=+t.slice(e+1))<0?-e:0:(e=t.indexOf("."))<0?0:t.length-1-e}function Ba(t){var e=2*Math.PI;return(t%e+e)%e}function Fa(t){return-1e-4<t&&t<1e-4}var Va=/^(?:(\d{4})(?:[-\/](\d{1,2})(?:[-\/](\d{1,2})(?:[T ](\d{1,2})(?::(\d\d)(?::(\d\d)(?:[.,](\d+))?)?)?(Z|[\+\-]\d\d:?\d\d)?)?)?)?)?$/;function Ha(t){var e,n;return t instanceof Date?t:"string"==typeof t?(e=Va.exec(t))?e[8]?(n=+e[4]||0,"Z"!==e[8].toUpperCase()&&(n-=e[8].slice(0,3)),new Date(Date.UTC(+e[1],+(e[2]||1)-1,+e[3]||1,n,+(e[5]||0),+e[6]||0,+e[7]||0))):new Date(+e[1],+(e[2]||1)-1,+e[3]||1,+e[4]||0,+(e[5]||0),+e[6]||0,+e[7]||0):new Date(NaN):null==t?new Date(NaN):new Date(Math.round(t))}function Wa(t){var e;return 0===t?0:(e=Math.floor(Math.log(t)/Math.LN10),10<=t/Math.pow(10,e)&&e++,e)}function Ga(t,e){var n=Wa(t),i=Math.pow(10,n),r=t/i;return t=(e=e?r<1.5?1:r<2.5?2:r<4?3:r<7?5:10:r<1?1:r<2?2:r<3?3:r<5?5:10)*i,-20<=n?+t.toFixed(n<0?-n:0):t}function Xa(t){return isNaN(t)?"-":(t=(t+"").split("."))[0].replace(/(\d{1,3})(?=(?:\d{3})+(?!\d))/g,"$1,")+(1<t.length?"."+t[1]:"")}var Ua=X,qa=/([&<>"'])/g,Ya={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function ja(t){return null==t?"":(t+"").replace(qa,(function(t,e){return Ya[e]}))}function Za(t,e){return"{"+t+(null==e?"":e)+"}"}var $a=["a","b","c","d","e","f","g"];function Ka(t,e){var n=(t=E(t)?{color:t,extraCssText:e}:t||{}).color,i=t.type,r=(e=t.extraCssText,t.renderMode||"html");return t=t.markerId||"X",n?"html"===r?"subItem"===i?'<span style="display:inline-block;vertical-align:middle;margin-right:8px;margin-left:3px;border-radius:4px;width:4px;height:4px;background-color:'+ja(n)+";"+(e||"")+'"></span>':'<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:'+ja(n)+";"+(e||"")+'"></span>':{renderMode:r,content:"{marker"+t+"|}  ",style:{color:n}}:""}function Qa(t,e){return"0000".substr(0,e-(t+="").length)+t}function Ja(t,e,n){"week"!==t&&"month"!==t&&"quarter"!==t&&"half-year"!==t&&"year"!==t||(t="MM-dd\nyyyy");var i=(e=Ha(e))["get"+(n=n?"UTC":"")+"FullYear"](),r=e["get"+n+"Month"]()+1,o=e["get"+n+"Date"](),a=e["get"+n+"Hours"](),s=e["get"+n+"Minutes"](),l=e["get"+n+"Seconds"]();return e=e["get"+n+"Milliseconds"](),t.replace("MM",Qa(r,2)).replace("M",r).replace("yyyy",i).replace("yy",i%100).replace("dd",Qa(o,2)).replace("d",o).replace("hh",Qa(a,2)).replace("h",a).replace("mm",Qa(s,2)).replace("m",s).replace("ss",Qa(l,2)).replace("s",l).replace("SSS",Qa(e,3))}var ts=Tn,es=k,ns=["left","right","top","bottom","width","height"],is=[["width","left","right"],["height","top","bottom"]];function rs(t,e,n,i,r){var o=0,a=0,s=(null==i&&(i=1/0),null==r&&(r=1/0),0);e.eachChild((function(l,h){var u,c,d,f=l.position,p=l.getBoundingRect();h=(h=e.childAt(h+1))&&h.getBoundingRect(),s="horizontal"===t?(c=p.width+(h?-h.x+p.x:0),i<(u=o+c)||l.newline?(o=0,u=c,a+=s+n,p.height):Math.max(s,p.height)):(c=p.height+(h?-h.y+p.y:0),r<(d=a+c)||l.newline?(o+=s+n,a=0,d=c,p.width):Math.max(s,p.width)),l.newline||(f[0]=o,f[1]=a,"horizontal"===t?o=u+n:a=d+n)}))}function os(t,e,n){var i=(n=z(n)?n:{}).ignoreSize,r=(O(i)||(i=[i,i]),n=o(is[0],0),o(is[1],1));function o(n,r){var o={},l=0,h={},u=0;if(es(n,(function(e){h[e]=t[e]})),es(n,(function(t){a(e,t)&&(o[t]=h[t]=e[t]),s(o,t)&&l++,s(h,t)&&u++})),i[r])s(e,n[1])?h[n[2]]=null:s(e,n[2])&&(h[n[1]]=null);else if(2!==u&&l){if(!(2<=l))for(var c=0;c<n.length;c++){var d=n[c];if(!a(o,d)&&a(t,d)){o[d]=t[d];break}}return o}return h}function a(t,e){return t.hasOwnProperty(e)}function s(t,e){return null!=t[e]&&"auto"!==t[e]}function l(t,e,n){es(t,(function(t){e[t]=n[t]}))}l(is[0],t,n),l(is[1],t,r)}function as(t){return e={},(n=t)&&e&&es(ns,(function(t){n.hasOwnProperty(t)&&(e[t]=n[t])})),e;var e,n}L(rs,"vertical"),L(rs,"horizontal");var ss,ls,hs,us=qi(),cs=Da.extend({type:"component",id:"",name:"",mainType:"",subType:"",componentIndex:0,defaultOption:null,ecModel:null,dependentModels:[],uid:null,layoutMode:null,$constructor:function(t,e,n,i){Da.call(this,t,e,n,i),this.uid=Pa("ec_cpt_model")},init:function(t,e,n,i){this.mergeDefaultAndTheme(t,n)},mergeDefaultAndTheme:function(t,e){var n=this.layoutMode,i=n?as(t):{};v(t,e.getTheme().get(this.mainType)),v(t,this.getDefaultOption()),n&&os(t,i,n)},mergeOption:function(t,e){v(this.option,t,!0);var n=this.layoutMode;n&&os(this.option,t,n)},optionUpdated:function(t,e){},getDefaultOption:function(){var t=us(this);if(!t.defaultOption){for(var e=[],n=this.constructor;n;){var i=n.prototype.defaultOption;i&&e.push(i),n=n.superClass}for(var r={},o=e.length-1;0<=o;o--)r=v(r,e[o],!0);t.defaultOption=r}return t.defaultOption},getReferringComponents:function(t){return this.ecModel.queryComponents({mainType:t,index:this.get(t+"Index",!0),id:this.get(t+"Id",!0)})}});function ds(t,e){return t[e]||(t[e]={predecessor:[],successor:[]}),t[e]}rr(cs,{registerWhenExtend:!0}),ls={},(ss=cs).registerSubTypeDefaulter=function(t,e){t=Qi(t),ls[t.main]=e},ss.determineSubType=function(t,e){var n,i=e.type;return i||(n=Qi(t).main,ss.hasSubTypes(t)&&ls[n]&&(i=ls[n](e))),i},hs=function(t){var e=[];return k(cs.getClassesByMainType(t),(function(t){e=e.concat(t.prototype.dependencies||[])})),e=I(e,(function(t){return Qi(t).main})),"dataset"!==t&&M(e,"dataset")<=0&&e.unshift("dataset"),e},cs.topologicalTravel=function(t,e,n,i){if(t.length){o={},a=[],k(r=e,(function(t){var e,n,i=ds(o,t),s=i.originalDeps=hs(t);e=r,n=[],k(s,(function(t){0<=M(e,t)&&n.push(t)})),s=n,i.entryCount=s.length,0===i.entryCount&&a.push(t),k(s,(function(e){M(i.predecessor,e)<0&&i.predecessor.push(e);var n=ds(o,e);M(n.successor,e)<0&&n.successor.push(t)}))}));var r,o,a,s=(e={graph:o,noEntryList:a}).graph,l=e.noEntryList,h={};for(k(t,(function(t){h[t]=!0}));l.length;){var u=l.pop(),c=s[u],d=!!h[u];d&&(n.call(i,u,c.originalDeps.slice()),delete h[u]),k(c.successor,d?p:f)}k(h,(function(){throw new Error("Circle dependency may exists")}))}function f(t){s[t].entryCount--,0===s[t].entryCount&&l.push(t)}function p(t){h[t]=!0,f(t)}},C(cs,{getBoxLayoutParams:function(){return{left:this.get("left"),top:this.get("top"),right:this.get("right"),bottom:this.get("bottom"),width:this.get("width"),height:this.get("height")}}}),wi="";var fs={color:["#c23531","#2f4554","#61a0a8","#d48265","#91c7ae","#749f83","#ca8622","#bda29a","#6e7074","#546570","#c4ccd3"],gradientColor:["#f6efa6","#d88273","#bf444c"],textStyle:{fontFamily:(wi="undefined"!=typeof navigator?navigator.platform||"":wi).match(/^Win/)?"Microsoft YaHei":"sans-serif",fontSize:12,fontStyle:"normal",fontWeight:"normal"},blendMode:null,animation:"auto",animationDuration:1e3,animationDurationUpdate:300,animationEasing:"exponentialOut",animationEasingUpdate:"cubicOut",animationThreshold:2e3,progressiveThreshold:3e3,progressive:400,hoverLayerThreshold:3e3,useUTC:!1},ps=qi(),gs={clearColorPalette:function(){ps(this).colorIdx=0,ps(this).colorNameMap={}},getColorFromPalette:function(t,e,n){var i,r,o=(e=ps(e=e||this)).colorIdx||0,a=e.colorNameMap=e.colorNameMap||{};return a.hasOwnProperty(t)?a[t]:(i=Bi(this.get("color",!0)),r=this.get("colorLayer",!0),(r=(r=null!=n&&r?function(t,e){for(var n=t.length,i=0;i<n;i++)if(t[i].length>e)return t[i];return t[n-1]}(r,n):i)||i)&&r.length?(n=r[o],t&&(a[t]=n),e.colorIdx=(o+1)%r.length,n):void 0)}},ms="original",ys="arrayRows",vs="objectRows",_s="keyedColumns",xs="unknown",ws="typedArray";function bs(t){this.fromDataset=t.fromDataset,this.data=t.data||(t.sourceFormat===_s?{}:[]),this.sourceFormat=t.sourceFormat||xs,this.seriesLayoutBy=t.seriesLayoutBy||"column",this.dimensionsDefine=t.dimensionsDefine,this.encodeDefine=t.encodeDefine&&K(t.encodeDefine),this.startIndex=t.startIndex||0,this.dimensionsDetectCount=t.dimensionsDetectCount}bs.seriesDataToSource=function(t){return new bs({data:t,sourceFormat:N(t)?ws:ms,fromDataset:!1})},er(bs);var Ms=1,Ss=2,Cs=3,Ts=qi();function ks(t){var n,i=t.option,r=i.data,o=N(r)?ws:ms,a=!1,s=i.seriesLayoutBy,l=i.sourceHeader,h=i.dimensions,u=Ls(t);u&&(r=(n=u.option).source,o=Ts(u).sourceFormat,a=!0,s=s||n.seriesLayoutBy,null==l&&(l=n.sourceHeader),h=h||n.dimensions),u=function(t,n,i,r,o){return t?(n===ys?("auto"===r||null==r?Ds((function(t){null!=t&&"-"!==t&&(E(t)?null==s&&(s=1):s=0)}),i,t,10):s=r?1:0,o||1!==s||(o=[],Ds((function(t,e){o[e]=null!=t?t:""}),i,t)),a=o?o.length:"row"===i?t.length:t[0]?t[0].length:null):n===vs?o=o||function(t){for(var e,n,i=0;i<t.length&&!(e=t[i++]););if(e)return n=[],k(e,(function(t,e){n.push(e)})),n}(t):n===_s?o||(o=[],k(t,(function(t,e){o.push(e)}))):n===ms?a=O(r=Hi(t[0]))&&r.length||1:n===ws&&e&&U(!!o,"dimensions must be given if data is TypedArray."),{startIndex:s,dimensionsDefine:Is(o),dimensionsDetectCount:a}):{dimensionsDefine:Is(o)};var a,s}(r,o,s,l,h),Ts(t).source=new bs({data:r,fromDataset:a,seriesLayoutBy:s,sourceFormat:o,dimensionsDefine:u.dimensionsDefine,startIndex:u.startIndex,dimensionsDetectCount:u.dimensionsDetectCount,encodeDefine:i.encode})}function Is(t){var e;if(t)return e=K(),I(t,(function(t,n){var i;return null!=(t=_({},z(t)?t:{name:t})).name&&(t.name+="",null==t.displayName&&(t.displayName=t.name),(i=e.get(t.name))?t.name+="-"+i.count++:e.set(t.name,{count:1})),t}))}function Ds(t,e,n,i){if(null==i&&(i=1/0),"row"===e)for(var r=0;r<n.length&&r<i;r++)t(n[r]?n[r][0]:null,r);else{var o=n[0]||[];for(r=0;r<o.length&&r<i;r++)t(o[r],r)}}function As(t,e,n){var i,r,o,a,s,l={},h=Ls(e);return h&&t&&(i=[],r=[],e=e.ecModel,e=Ts(e).datasetMap,h=h.uid+"_"+n.seriesLayoutBy,k(t=t.slice(),(function(e,n){z(e)||(t[n]={name:e}),"ordinal"===e.type&&null==o&&(a=c(t[o=n])),l[e.name]=[]})),s=e.get(h)||e.set(h,{categoryWayDim:a,valueWayDim:0}),k(t,(function(t,e){var n,a=t.name;t=c(t),null==o?(n=s.valueWayDim,u(l[a],n,t),u(r,n,t),s.valueWayDim+=t):o===e?(u(l[a],0,t),u(i,0,t)):(n=s.categoryWayDim,u(l[a],n,t),u(r,n,t),s.categoryWayDim+=t)})),i.length&&(l.itemName=i),r.length)&&(l.seriesName=r),l;function u(t,e,n){for(var i=0;i<n;i++)t.push(e+i)}function c(t){return(t=t.dimsDef)?t.length:1}}function Ls(t){var e=t.option;if(!e.data)return t.ecModel.getComponent("dataset",e.datasetIndex||0)}function Os(t,e){var n,i,r,o=t.data,a=t.sourceFormat,s=t.seriesLayoutBy,l=t.dimensionsDefine,h=t.startIndex,u=e;if(!N(o)){if(l&&(z(l=l[u])?(i=l.name,r=l.type):E(l)&&(i=l)),null!=r)return"ordinal"===r?Ms:Cs;if(a===ys)if("row"===s){for(var c=o[u],d=0;d<(c||[]).length&&d<5;d++)if(null!=(n=m(c[h+d])))return n}else for(d=0;d<o.length&&d<5;d++){var f=o[h+d];if(f&&null!=(n=m(f[u])))return n}else if(a===vs){if(!i)return Cs;for(d=0;d<o.length&&d<5;d++)if((p=o[d])&&null!=(n=m(p[i])))return n}else if(a===_s){if(!i)return Cs;if(!(c=o[i])||N(c))return Cs;for(d=0;d<c.length&&d<5;d++)if(null!=(n=m(c[d])))return n}else if(a===ms)for(d=0;d<o.length&&d<5;d++){var p,g=Hi(p=o[d]);if(!O(g))return Cs;if(null!=(n=m(g[u])))return n}}return Cs;function m(t){var e=E(t);return null!=t&&isFinite(t)&&""!==t?e?Ss:Cs:e&&"-"!==t?Ms:void 0}}var Ps="\0_ec_inner",Es=Da.extend({init:function(t,e,n,i){n=n||{},this.option=null,this._theme=new Da(n),this._optionManager=i},setOption:function(t,e){U(!(Ps in t),"please use chart.getOption()"),this._optionManager.setOption(t,e),this.resetOption(null)},resetOption:function(t){var e,n=!1,i=this._optionManager;return t&&"recreate"!==t||(e=i.mountOption("recreate"===t),this.option&&"recreate"!==t?(this.restoreData(),this.mergeOption(e)):function(t){this.option={},this.option[Ps]=1,this._componentsMap=K({series:[]}),this._seriesIndices,this._seriesIndicesMap,function(t,e){var n=t.color&&!t.colorLayer;k(e,(function(e,i){"colorLayer"===i&&n||cs.hasClass(i)||("object"==l(e)?t[i]=t[i]?v(t[i],e,!1):y(e):null==t[i]&&(t[i]=e))}))}(t,this._theme.option),v(t,fs,!1),this.mergeOption(t)}.call(this,e),n=!0),"timeline"!==t&&"media"!==t||this.restoreData(),t&&"recreate"!==t&&"timeline"!==t||(e=i.getTimelineOption(this))&&(this.mergeOption(e),n=!0),t&&"recreate"!==t&&"media"!==t||(e=i.getMediaOption(this,this._api)).length&&k(e,(function(t){this.mergeOption(t,n=!0)}),this),n},mergeOption:function(t){var e=this.option,n=this._componentsMap,i=[];Ts(this).datasetMap=K(),k(t,(function(t,n){null!=t&&(cs.hasClass(n)?n&&i.push(n):e[n]=null==e[n]?y(t):v(e[n],t,!0))})),cs.topologicalTravel(i,cs.getAllClassMainTypes(),(function(i,r){var o=Bi(t[i]),a=(function(t){var e=K();Ei(t,(function(t,n){var i=t.exist;i&&e.set(i.id,t)})),Ei(t,(function(t,n){var i=t.option;U(!i||null==i.id||!e.get(i.id)||e.get(i.id)===t,"id duplicates: "+(i&&i.id)),i&&null!=i.id&&e.set(i.id,t),t.keyInfo||(t.keyInfo={})})),Ei(t,(function(t,n){var i=t.exist,r=t.option,o=t.keyInfo;if(zi(r)){if(o.name=null!=r.name?r.name+"":i?i.name:Ni+n,i)o.id=i.id;else if(null!=r.id)o.id=r.id+"";else for(var a=0;o.id="\0"+o.name+"\0"+a++,e.get(o.id););e.set(o.id,t)}}))}(o=Wi(n.get(i),o)),k(o,(function(t,e){var n,r=t.option;z(r)&&(t.keyInfo.mainType=i,t.keyInfo.subType=(n=i,r=r,t=t.exist,r.type||(t?t.subType:cs.determineSubType(n,r))))})),function(t,e){O(e)||(e=e?[e]:[]);var n={};return k(e,(function(e){n[e]=(t.get(e)||[]).slice()})),n}(n,r));e[i]=[],n.set(i,[]),k(o,(function(t,r){var o,s=t.exist,l=t.option;U(z(l)||s,"Empty component definition"),l?(o=cs.getClass(i,t.keyInfo.subType,!0),s&&s.constructor===o?(s.name=t.keyInfo.name,s.mergeOption(l,this),s.optionUpdated(l,!1)):(t=_({dependentModels:a,componentIndex:r},t.keyInfo),_(s=new o(l,this,this,t),t),s.init(l,this,this,t),s.optionUpdated(null,!0))):(s.mergeOption({},this),s.optionUpdated({},!1)),n.get(i)[r]=s,e[i][r]=s.option}),this),"series"===i&&zs(this,n.get("series"))}),this),this._seriesIndicesMap=K(this._seriesIndices=this._seriesIndices||[])},getOption:function(){var t=y(this.option);return k(t,(function(e,n){if(cs.hasClass(n)){for(var i=(e=Bi(e)).length-1;0<=i;i--)Xi(e[i])&&e.splice(i,1);t[n]=e}})),delete t[Ps],t},getTheme:function(){return this._theme},getComponent:function(t,e){if(t=this._componentsMap.get(t))return t[e||0]},queryComponents:function(t){var e,n,i,r,o,a,s=t.mainType;return s&&(e=t.index,n=t.id,i=t.name,r=this._componentsMap.get(s))&&r.length?Rs(null!=e?D(I(e=O(e)?e:[e],(function(t){return r[t]})),(function(t){return!!t})):null!=n?(o=O(n),D(r,(function(t){return o&&0<=M(n,t.id)||!o&&t.id===n}))):null!=i?(a=O(i),D(r,(function(t){return a&&0<=M(i,t.name)||!a&&t.name===i}))):r.slice(),t):[]},findComponents:function(t){var e,n=t.query,i=t.mainType,r=(r=i+"Index",o=i+"Id",e=i+"Name",!(n=n)||null==n[r]&&null==n[o]&&null==n[e]?null:{mainType:i,index:n[r],id:n[o],name:n[e]}),o=r?this.queryComponents(r):this._componentsMap.get(i);return n=Rs(o,t),t.filter?D(n,t.filter):n},eachComponent:function(t,e,n){var i=this._componentsMap;"function"==typeof t?(n=e,e=t,i.each((function(t,i){k(t,(function(t,r){e.call(n,i,t,r)}))}))):E(t)?k(i.get(t),e,n):z(t)&&k(this.findComponents(t),e,n)},getSeriesByName:function(t){return D(this._componentsMap.get("series"),(function(e){return e.name===t}))},getSeriesByIndex:function(t){return this._componentsMap.get("series")[t]},getSeriesByType:function(t){return D(this._componentsMap.get("series"),(function(e){return e.subType===t}))},getSeries:function(){return this._componentsMap.get("series").slice()},getSeriesCount:function(){return this._componentsMap.get("series").length},eachSeries:function(t,e){Ns(this),k(this._seriesIndices,(function(n){var i=this._componentsMap.get("series")[n];t.call(e,i,n)}),this)},eachRawSeries:function(t,e){k(this._componentsMap.get("series"),t,e)},eachSeriesByType:function(t,e,n){Ns(this),k(this._seriesIndices,(function(i){var r=this._componentsMap.get("series")[i];r.subType===t&&e.call(n,r,i)}),this)},eachRawSeriesByType:function(t,e,n){return k(this.getSeriesByType(t),e,n)},isSeriesFiltered:function(t){return Ns(this),null==this._seriesIndicesMap.get(t.componentIndex)},getCurrentSeriesIndices:function(){return(this._seriesIndices||[]).slice()},filterSeries:function(t,e){Ns(this),zs(this,t=D(this._componentsMap.get("series"),t,e))},restoreData:function(t){var e=this._componentsMap,n=(zs(this,e.get("series")),[]);e.each((function(t,e){n.push(e)})),cs.topologicalTravel(n,cs.getAllClassMainTypes(),(function(n,i){k(e.get(n),(function(e){"series"===n&&function(t,e){var n,i;if(e)return n=e.seiresIndex,i=e.seriesId,e=e.seriesName,null!=n&&t.componentIndex!==n||null!=i&&t.id!==i||null!=e&&t.name!==e}(e,t)||e.restoreData()}))}))}});function zs(t,e){t._seriesIndicesMap=K(t._seriesIndices=I(e,(function(t){return t.componentIndex}))||[])}function Rs(t,e){return e.hasOwnProperty("subType")?D(t,(function(t){return t.subType===e.subType})):t}function Ns(t){if(e&&!t._seriesIndices)throw new Error("Option should contains series.")}C(Es,gs);var Bs=["getDom","getZr","getWidth","getHeight","getDevicePixelRatio","dispatchAction","isDisposed","on","off","getDataURL","getConnectedDataURL","getModel","getOption","getViewOfComponentModel","getViewOfSeriesModel"];function Fs(t){k(Bs,(function(e){this[e]=A(t[e],t)}),this)}var Vs={};function Hs(){this._coordinateSystems=[]}Hs.prototype={constructor:Hs,create:function(t,e){var n=[];k(Vs,(function(i,r){i=i.create(t,e),n=n.concat(i||[])})),this._coordinateSystems=n},update:function(t,e){k(this._coordinateSystems,(function(n){n.update&&n.update(t,e)}))},getCoordinateSystems:function(){return this._coordinateSystems.slice()}},Hs.register=function(t,e){Vs[t]=e},Hs.get=function(t){return Vs[t]};var Ws=k,Gs=y,Xs=I,Us=v,qs=/^(min|max)?(.+)$/;function Ys(t){this._api=t,this._timelineOptions=[],this._mediaList=[],this._mediaDefault,this._currentMediaIndices=[],this._optionBackup,this._newBaseOption}var js=k,Zs=z,$s=["areaStyle","lineStyle","nodeStyle","linkStyle","chordStyle","label","labelLine"];function Ks(t){var e=t&&t.itemStyle;if(e)for(var n=0,i=$s.length;n<i;n++){var r=$s[n],o=e.normal,a=e.emphasis;o&&o[r]&&(t[r]=t[r]||{},t[r].normal?v(t[r].normal,o[r]):t[r].normal=o[r],o[r]=null),a&&a[r]&&(t[r]=t[r]||{},t[r].emphasis?v(t[r].emphasis,a[r]):t[r].emphasis=a[r],a[r]=null)}}function Qs(t,e,n){var i,r;t&&t[e]&&(t[e].normal||t[e].emphasis)&&(i=t[e].normal,r=t[e].emphasis,i&&(n?(t[e].normal=t[e].emphasis=null,x(t[e],i)):t[e]=i),r)&&(t.emphasis=t.emphasis||{},t.emphasis[e]=r)}function Js(t){Qs(t,"itemStyle"),Qs(t,"lineStyle"),Qs(t,"areaStyle"),Qs(t,"label"),Qs(t,"labelLine"),Qs(t,"upperLabel"),Qs(t,"edgeLabel")}function tl(t,e){var n=Zs(t)&&t[e],i=Zs(n)&&n.textStyle;if(i)for(var r=0,o=Vi.length;r<o;r++)e=Vi[r],i.hasOwnProperty(e)&&(n[e]=i[e])}function el(t){t&&(Js(t),tl(t,"label"),t.emphasis)&&tl(t.emphasis,"label")}function nl(t){return O(t)?t:t?[t]:[]}function il(t){return(O(t)?t[0]:t)||{}}function rl(t){k(ol,(function(e){e[0]in t&&!(e[1]in t)&&(t[e[1]]=t[e[0]])}))}var ol=[["x","left"],["y","top"],["x2","right"],["y2","bottom"]],al=["grid","geo","parallel","legend","toolbox","title","visualMap","dataZoom","timeline"];function sl(t,e){(function(t,e){js(nl(t.series),(function(t){if(Zs(t)&&Zs(t)){Ks(t),Js(t),tl(t,"label"),tl(t,"upperLabel"),tl(t,"edgeLabel"),t.emphasis&&(tl(t.emphasis,"label"),tl(t.emphasis,"upperLabel"),tl(t.emphasis,"edgeLabel"));var e=t.markPoint,n=(e&&(Ks(e),el(e)),t.markLine),i=(n&&(Ks(n),el(n)),t.markArea),r=(i&&el(i),t.data);if("graph"===t.type){r=r||t.nodes;var o=t.links||t.edges;if(o&&!N(o))for(var a=0;a<o.length;a++)el(o[a]);k(t.categories,(function(t){Js(t)}))}if(r&&!N(r))for(a=0;a<r.length;a++)el(r[a]);if((e=t.markPoint)&&e.data){var s=e.data;for(a=0;a<s.length;a++)el(s[a])}if((n=t.markLine)&&n.data){var l=n.data;for(a=0;a<l.length;a++)O(l[a])?(el(l[a][0]),el(l[a][1])):el(l[a])}"gauge"===t.type?(tl(t,"axisLabel"),tl(t,"title"),tl(t,"detail")):"treemap"===t.type?(Qs(t.breadcrumb,"itemStyle"),k(t.levels,(function(t){Js(t)}))):"tree"===t.type&&Js(t.leaves)}}));var n=["xAxis","yAxis","radiusAxis","angleAxis","singleAxis","parallelAxis","radar"];e&&n.push("valueAxis","categoryAxis","logAxis","timeAxis"),js(n,(function(e){js(nl(t[e]),(function(t){t&&(tl(t,"axisLabel"),tl(t.axisPointer,"label"))}))})),js(nl(t.parallel),(function(t){tl(t=t&&t.parallelAxisDefault,"axisLabel"),tl(t&&t.axisPointer,"label")})),js(nl(t.calendar),(function(t){Qs(t,"itemStyle"),tl(t,"dayLabel"),tl(t,"monthLabel"),tl(t,"yearLabel")})),js(nl(t.radar),(function(t){tl(t,"name")})),js(nl(t.geo),(function(t){Zs(t)&&(el(t),js(nl(t.regions),(function(t){el(t)})))})),js(nl(t.timeline),(function(t){el(t),Qs(t,"label"),Qs(t,"itemStyle"),Qs(t,"controlStyle",!0),O(t=t.data)&&k(t,(function(t){z(t)&&(Qs(t,"label"),Qs(t,"itemStyle"))}))})),js(nl(t.toolbox),(function(t){Qs(t,"iconStyle"),js(t.feature,(function(t){Qs(t,"iconStyle")}))})),tl(il(t.axisPointer),"label"),tl(il(t.tooltip).axisPointer,"label")})(t,e),t.series=Bi(t.series),k(t.series,(function(t){if(z(t)){var e=t.type;if("line"===e)null!=t.clipOverflow&&(t.clip=t.clipOverflow);else if("pie"===e||"gauge"===e)null!=t.clockWise&&(t.clockwise=t.clockWise);else if("gauge"===e&&null!=(e=function(t,e){e=e.split(",");for(var n=t,i=0;i<e.length&&null!=(n=n&&n[e[i]]);i++);return n}(t,"pointer.color"))){var n=t,i="itemStyle.color";i=i.split(",");for(var r,o=n,a=0;a<i.length-1;a++)null==o[r=i[a]]&&(o[r]={}),o=o[r];null!=o[i[a]]||(o[i[a]]=e)}rl(t)}})),t.dataRange&&(t.visualMap=t.dataRange),k(al,(function(e){(e=t[e])&&k(e=O(e)?e:[e],(function(t){rl(t)}))}))}function ll(t){k(t,(function(e,n){var i=[],r=[NaN,NaN],o=[e.stackResultDimension,e.stackedOverDimension],a=e.data,s=e.isStackedByIndex;o=a.map(o,(function(o,l,h){var u,c,d=a.get(e.stackedDimension,h);if(isNaN(d))return r;s?c=a.getRawIndex(h):u=a.get(e.stackedByDimension,h);for(var f=NaN,p=n-1;0<=p;p--){var g=t[p];if(0<=(c=s?c:g.data.rawIndexOf(g.stackedByDimension,u))&&(g=g.data.getByRawIndex(g.stackResultDimension,c),0<=d&&0<g||d<=0&&g<0)){d+=g,f=g;break}}return i[0]=d,i[1]=f,i})),a.hostModel.setData(o),e.data=o}))}function hl(t,n){bs.isInstance(t)||(t=bs.seriesDataToSource(t)),this._source=t;var i=this._data=t.data,r=t.sourceFormat;if(r===ws){if(e&&null==n)throw new Error("Typed array data must specify dimension size");this._offset=0,this._dimSize=n,this._data=i}n=ul[r===ys?r+"_"+t.seriesLayoutBy:r],e&&U(n,"Invalide sourceFormat: "+r),_(this,n)}var ul=((lr=hl.prototype).pure=!(Ys.prototype={constructor:Ys,setOption:function(t,e){t&&k(Bi(t.series),(function(t){t&&t.data&&N(t.data)&&j(t.data)})),t=Gs(t);var n,i=this._optionBackup;t=function(t,e,n){var i,r,o,a=[],s=[],l=t.timeline;return t.baseOption&&(r=t.baseOption),(l||t.options)&&(r=r||{},a=(t.options||[]).slice()),t.media&&(r=r||{},o=t.media,Ws(o,(function(t){t&&t.option&&(t.query?s.push(t):i=i||t)}))),(r=r||t).timeline||(r.timeline=l),Ws([r].concat(a).concat(I(s,(function(t){return t.option}))),(function(t){Ws(e,(function(e){e(t,n)}))})),{baseOption:r,timelineOptions:a,mediaDefault:i,mediaList:s}}.call(this,t,e,!i),this._newBaseOption=t.baseOption,i?(n=i.baseOption,e=t.baseOption,Ws(e=e||{},(function(t,e){var i,r;null!=t&&(i=n[e],cs.hasClass(e)?(t=Bi(t),r=Wi(i=Bi(i),t),n[e]=Xs(r,(function(t){return t.option&&t.exist?Us(t.exist,t.option,!0):t.exist||t.option}))):n[e]=Us(i,t,!0))})),t.timelineOptions.length&&(i.timelineOptions=t.timelineOptions),t.mediaList.length&&(i.mediaList=t.mediaList),t.mediaDefault&&(i.mediaDefault=t.mediaDefault)):this._optionBackup=t},mountOption:function(t){var e=this._optionBackup;return this._timelineOptions=Xs(e.timelineOptions,Gs),this._mediaList=Xs(e.mediaList,Gs),this._mediaDefault=Gs(e.mediaDefault),this._currentMediaIndices=[],Gs(t?e.baseOption:this._newBaseOption)},getTimelineOption:function(t){var e=this._timelineOptions;return e.length&&(t=t.getComponent("timeline"))?Gs(e[t.getCurrentIndex()]):void 0},getMediaOption:function(t){var e=this._api.getWidth(),n=this._api.getHeight(),i=this._mediaList,r=this._mediaDefault,o=[],a=[];if(i.length||r){for(var s,l,h=0,u=i.length;h<u;h++)!function(t,e,n){var i={width:e,height:n,aspectratio:e/n},r=!0;return k(t,(function(t,e){var n;(e=e.match(qs))&&e[1]&&e[2]&&(n=e[1],e=e[2].toLowerCase(),e=i[e],t=t,("min"===(n=n)?t<=e:"max"===n?e<=t:e===t)||(r=!1))})),r}(i[h].query,e,n)||o.push(h);(o=!o.length&&r?[-1]:o).length&&(s=o,l=this._currentMediaIndices,s.join(",")!==l.join(","))&&(a=Xs(o,(function(t){return Gs((-1===t?r:i[t]).option)}))),this._currentMediaIndices=o}return a}}),{arrayRows_column:{pure:lr.persistent=!0,count:function(){return Math.max(0,this._data.length-this._source.startIndex)},getItem:function(t){return this._data[t+this._source.startIndex]},appendData:fl},arrayRows_row:{pure:!0,count:function(){var t=this._data[0];return t?Math.max(0,t.length-this._source.startIndex):0},getItem:function(t){t+=this._source.startIndex;for(var e=[],n=this._data,i=0;i<n.length;i++){var r=n[i];e.push(r?r[t]:null)}return e},appendData:function(){throw new Error('Do not support appendData when set seriesLayoutBy: "row".')}},objectRows:{pure:!0,count:cl,getItem:dl,appendData:fl},keyedColumns:{pure:!0,count:function(){var t=this._source.dimensionsDefine[0].name;return(t=this._data[t])?t.length:0},getItem:function(t){for(var e=[],n=this._source.dimensionsDefine,i=0;i<n.length;i++){var r=this._data[n[i].name];e.push(r?r[t]:null)}return e},appendData:function(t){var e=this._data;k(t,(function(t,n){for(var i=e[n]||(e[n]=[]),r=0;r<(t||[]).length;r++)i.push(t[r])}))}},original:{count:cl,getItem:dl,appendData:fl},typedArray:{persistent:!(lr.getSource=function(){return this._source}),pure:!0,count:function(){return this._data?this._data.length/this._dimSize:0},getItem:function(t,e){t-=this._offset,e=e||[];for(var n=this._dimSize*t,i=0;i<this._dimSize;i++)e[i]=this._data[n+i];return e},appendData:function(t){e&&U(N(t),"Added data must be TypedArray if data in initialization is TypedArray"),this._data=t},clean:function(){this._offset+=this.count(),this._data=null}}});function cl(){return this._data.length}function dl(t){return this._data[t]}function fl(t){for(var e=0;e<t.length;e++)this._data.push(t[e])}var pl={arrayRows:gl,objectRows:function(t,e,n,i){return null!=n?t[i]:t},keyedColumns:gl,original:function(t,e,n,i){return t=Hi(t),null!=n&&t instanceof Array?t[n]:t},typedArray:gl};function gl(t,e,n,i){return null!=n?t[n]:t}var ml={arrayRows:yl,objectRows:function(t,e,n,i){return vl(t[e],this._dimensionInfos[e])},keyedColumns:yl,original:function(t,e,n,i){var r=t&&(null==t.value?t:t.value);return this._rawData.pure||!zi(t=t)||t instanceof Array||(this.hasItemOption=!0),vl(r instanceof Array?r[i]:r,this._dimensionInfos[e])},typedArray:function(t,e,n,i){return t[i]}};function yl(t,e,n,i){return vl(t[i],this._dimensionInfos[e])}function vl(t,e){var n=e&&e.type;return"ordinal"===n?(e=e&&e.ordinalMeta)?e.parseAndCollect(t):t:null==(t="time"===n&&"number"!=typeof t&&null!=t&&"-"!==t?+Ha(t):t)||""===t?NaN:+t}function _l(t,e,n){if(t){var i,r,o,a=t.getRawDataItem(e);if(null!=a)return i=t.getProvider().getSource().sourceFormat,(t=t.getDimensionInfo(n))&&(r=t.name,o=t.index),pl[i](a,e,o,r)}}var xl=/\{@(.+?)\}/g;function wl(t){return new bl(t)}function bl(t){this._reset=(t=t||{}).reset,this._plan=t.plan,this._count=t.count,this._onDirty=t.onDirty,this._dirty=!0,this.context}Sa={getDataParams:function(t,e){var n=this.getData(e),i=this.getRawValue(t,e),r=n.getRawIndex(t),a=n.getName(t),s=n.getRawDataItem(t),l=n.getItemVisual(t,"color"),h=(t=n.getItemVisual(t,"borderColor"),this.ecModel.getComponent("tooltip")),u=(h="auto"===(h=h=h&&h.get("renderMode"))?o.domSupported?"html":"richText":h||"html",this.mainType),c="series"===u;return n=n.userOutput,{componentType:u,componentSubType:this.subType,componentIndex:this.componentIndex,seriesType:c?this.subType:null,seriesIndex:this.seriesIndex,seriesId:c?this.id:null,seriesName:c?this.name:null,name:a,dataIndex:r,data:s,dataType:e,value:i,color:l,borderColor:t,dimensionNames:n?n.dimensionNames:null,encode:n?n.encode:null,marker:Ka({color:l,renderMode:h}),$vars:["seriesName","name","value"]}},getFormattedLabel:function(t,e,n,i,r){e=e||"normal";var o=this.getData(n),a=o.getItemModel(t);return n=this.getDataParams(t,n),null!=i&&n.value instanceof Array&&(n.value=n.value[i]),"function"==typeof(a=a.get("normal"===e?[r||"label","formatter"]:[e,r||"label","formatter"]))?(n.status=e,n.dimensionIndex=i,a(n)):"string"==typeof a?function(t,e,n){var i=(e=O(e)?e:[e]).length;if(!i)return"";for(var r=e[0].$vars||[],o=0;o<r.length;o++){var a=$a[o];t=t.replace(Za(a),Za(a,0))}for(var s=0;s<i;s++)for(var l=0;l<r.length;l++){var h=e[s][r[l]];t=t.replace(Za($a[l],s),h)}return t}(a,n).replace(xl,(function(e,n){var i=n.length;return"["===n.charAt(0)&&"]"===n.charAt(i-1)&&(n=+n.slice(1,i-1)),_l(o,t,n)})):void 0},getRawValue:function(t,e){return _l(this.getData(e),t)},formatTooltip:function(){}};var Ml,Sl,Cl,Tl,kl,Il,Dl=((ka=bl.prototype).perform=function(t){var n,i,r=this._upstream,o=t&&t.skip,a=(this._dirty&&r&&((a=this.context).data=a.outputData=r.context.outputData),this.__pipeline&&(this.__pipeline.currentTask=this),this._plan&&!o&&(n=this._plan(this.context)),u(this._modBy)),s=this._modDataCount||0,l=u(t&&t.modBy),h=t&&t.modDataCount||0;function u(t){return 1<=t?t:1}if(a===l&&s===h||(n="reset"),!this._dirty&&"reset"!==n||(this._dirty=!1,i=function(t,e){var n,i;return t._dueIndex=t._outputDueEnd=t._dueEnd=0,t._settedOutputEnd=null,!e&&t._reset&&((n=t._reset(t.context))&&n.progress&&(i=n.forceFirstProgress,n=n.progress),O(n))&&!n.length&&(n=null),t._progress=n,t._modBy=t._modDataCount=null,(e=t._downstream)&&e.dirty(),i}(this,o)),this._modBy=l,this._modDataCount=h,a=t&&t.step,r?(e&&U(null!=r._outputDueEnd),this._dueEnd=r._outputDueEnd):(e&&U(!this._progress||this._count),this._dueEnd=this._count?this._count(this.context):1/0),this._progress){var c=this._dueIndex,d=Math.min(null!=a?this._dueIndex+a:1/0,this._dueEnd);if(!o&&(i||c<d)){var f=this._progress;if(O(f))for(var p=0;p<f.length;p++)Ol(this,f[p],c,d,l,h);else Ol(this,f,c,d,l,h)}this._dueIndex=d,s=null!=this._settedOutputEnd?this._settedOutputEnd:d,e&&U(s>=this._outputDueEnd),this._outputDueEnd=s}else this._dueIndex=this._outputDueEnd=null!=this._settedOutputEnd?this._settedOutputEnd:this._dueEnd;return this.unfinished()},Il={reset:function(t,e,n,i){Sl=t,Ml=e,Cl=n,Tl=i,kl=Math.ceil(Tl/Cl),Il.next=1<Cl&&0<Tl?Ll:Al}});function Al(){return Sl<Ml?Sl++:null}function Ll(){var t=Sl%kl*Cl+Math.ceil(Sl/kl);return t=Ml<=Sl?null:t<Tl?t:Sl,Sl++,t}function Ol(t,e,n,i,r,o){Dl.reset(n,i,r,o),t._callingProgress=e,t._callingProgress({start:n,end:i,count:i-n,next:Dl.next},t.context)}ka.dirty=function(){this._dirty=!0,this._onDirty&&this._onDirty(this.context)},ka.unfinished=function(){return this._progress&&this._dueIndex<this._dueEnd},ka.pipe=function(t){e&&U(t&&!t._disposed&&t!==this),this._downstream===t&&!this._dirty||((this._downstream=t)._upstream=this,t.dirty())},ka.dispose=function(){this._disposed||(this._upstream&&(this._upstream._downstream=null),this._downstream&&(this._downstream._upstream=null),this._dirty=!1,this._disposed=!0)},ka.getUpstream=function(){return this._upstream},ka.getDownstream=function(){return this._downstream},ka.setOutputEnd=function(t){this._outputDueEnd=this._settedOutputEnd=t};var Pl=qi(),El=cs.extend({type:"series.__base__",seriesIndex:0,coordinateSystem:null,defaultOption:null,legendVisualProvider:null,visualColorAccessPath:"itemStyle.color",visualBorderColorAccessPath:"itemStyle.borderColor",layoutMode:null,init:function(t,n,i,r){this.seriesIndex=this.componentIndex,this.dataTask=wl({count:Rl,reset:Nl}),this.dataTask.context={model:this},this.mergeDefaultAndTheme(t,i),ks(this),Fl(t=this.getInitialData(t,i),this),this.dataTask.context.data=t,e&&U(t,"getInitialData returned invalid data."),Pl(this).dataBeforeProcessed=t,zl(this)},mergeDefaultAndTheme:function(t,e){var n=this.layoutMode,i=n?as(t):{},r=this.subType;cs.hasClass(r),v(t,e.getTheme().get(this.subType)),v(t,this.getDefaultOption()),Fi(t,"label",["show"]),this.fillDataTextStyle(t.data),n&&os(t,i,n)},mergeOption:function(t,e){t=v(this.option,t,!0),this.fillDataTextStyle(t.data);var n=this.layoutMode;n&&os(this.option,t,n),ks(this),Fl(n=this.getInitialData(t,e),this),this.dataTask.dirty(),this.dataTask.context.data=n,Pl(this).dataBeforeProcessed=n,zl(this)},fillDataTextStyle:function(t){if(t&&!N(t))for(var e=["show"],n=0;n<t.length;n++)t[n]&&t[n].label&&Fi(t[n],"label",e)},getInitialData:function(){},appendData:function(t){this.getRawData().appendData(t.data)},getData:function(t){var e=Hl(this);return e?(e=e.context.data,null==t?e:e.getLinkedData(t)):Pl(this).data},setData:function(t){var e,n=Hl(this);n&&((e=n.context).data!==t&&n.modifyOutputEnd&&n.setOutputEnd(t.count()),e.outputData=t,n!==this.dataTask)&&(e.data=t),Pl(this).data=t},getSource:function(){return Ts(this).source},getRawData:function(){return Pl(this).dataBeforeProcessed},getBaseAxis:function(){var t=this.coordinateSystem;return t&&t.getBaseAxis&&t.getBaseAxis()},formatTooltip:function(t,e,n,i){var r,o,a=this,s="html"===(i=i||"html")?"<br/>":"\n",l="richText"===i,h={},u=0,c=this.getData(),d=c.mapDimension("defaultedTooltip",!0),f=d.length,p=this.getRawValue(t),m=O(p);function y(t,n){var s,d,f;(n=c.getDimensionInfo(n))&&!1!==n.otherDims.tooltip&&(s=n.type,d="sub"+a.seriesIndex+"at"+u,f="string"==typeof(f=Ka({color:v,type:"subItem",renderMode:i,markerId:d}))?f:f.content,(f=(r?f+ja(n.displayName||"-")+": ":"")+ja("ordinal"===s?t+"":"time"===s?e?"":Ja("yyyy/MM/dd hh:mm:ss",t):Xa(t)))&&o.push(f),l)&&(h[d]=v,++u)}var v=(v=z(v=c.getItemVisual(t,"color"))&&v.colorStops?(v.colorStops[0]||{}).color:v)||"transparent",_=(1<f||m&&!f?(r=function(t,e,n,i){if(t&&e){if(t.reduce&&t.reduce===g)return t.reduce(e,n,i);for(var r=0,o=t.length;r<o;r++)n=e.call(i,n,t[r],r,t);return n}}(_=p,(function(t,e,n){return t|((n=c.getDimensionInfo(n))&&!1!==n.tooltip&&null!=n.displayName)}),0),o=[],d.length?k(d,(function(e){y(_l(c,t,e),e)})):k(_,y),_=r?l?"\n":"<br/>":"",_+=o.join(_||", "),{renderMode:i,content:_,style:h}):function(t){return{renderMode:i,content:ja(Xa(t)),style:h}}(f?_l(c,t,d[0]):m?p[0]:p)).content;return f=a.seriesIndex+"at"+u,d=Ka({color:v,type:"item",renderMode:i,markerId:f}),h[f]=v,++u,m=c.getName(t),p=this.name,p=(p=Gi(this)?p:"")?ja(p)+(e?": ":s):"",f="string"==typeof d?d:d.content,{html:e?f+p+_:p+f+(m?ja(m)+": "+_:_),markers:h}},isAnimationEnabled:function(){var t;return!(o.node||(t=this.getShallow("animation"))&&this.getData().count()>this.getShallow("animationThreshold"))&&t},restoreData:function(){this.dataTask.dirty()},getColorFromPalette:function(t,e,n){var i=this.ecModel;return gs.getColorFromPalette.call(this,t,e,n)||i.getColorFromPalette(t,e,n)},coordDimToDataDim:function(t){return this.getRawData().mapDimension(t,!0)},getProgressive:function(){return this.get("progressive")},getProgressiveThreshold:function(){return this.get("progressiveThreshold")},getAxisTooltipData:null,getTooltipPosition:null,pipeTask:null,preventIncremental:null,pipelineContext:null});function zl(t){var e,n,i=t.name;Gi(t)||(t.name=(t=(e=(t=t).getRawData()).mapDimension("seriesName",!0),n=[],k(t,(function(t){(t=e.getDimensionInfo(t)).displayName&&n.push(t.displayName)})),n.join(" ")||i))}function Rl(t){return t.model.getRawData().count()}function Nl(t){return(t=t.model).setData(t.getRawData().cloneShallow()),Bl}function Bl(t,e){e.outputData&&t.end>e.outputData.count()&&e.model.getRawData().cloneShallow(e.outputData)}function Fl(t,e){k(t.CHANGABLE_METHODS,(function(n){t.wrapMethod(n,L(Vl,e))}))}function Vl(t){(t=Hl(t))&&t.setOutputEnd(this.count())}function Hl(t){var e,n=(t.ecModel||{}).scheduler;if(n=n&&n.getPipeline(t.uid))return(n=n.currentTask)&&(e=n.agentStubMap)?e.get(t.uid):n}C(El,Sa),C(El,gs);var Wl=function(){this.group=new Fe,this.uid=Pa("viewComponent")};function Gl(){var t=qi();return function(e){var n=t(e),i=(e=e.pipelineContext,n.large),r=n.progressiveRender,o=n.large=e&&e.large;return n=n.progressiveRender=e&&e.progressiveRender,!!(i^o||r^n)&&"reset"}}(Ta=Wl.prototype={constructor:Wl,init:function(t,e){},render:function(t,e,n,i){},dispose:function(){},filterForExposedEvent:null}).updateView=Ta.updateLayout=Ta.updateVisual=function(t,e,n,i){},Ji(Wl),rr(Wl,{registerWhenExtend:!0});var Xl=qi(),Ul=Gl();function ql(){this.group=new Fe,this.uid=Pa("viewChart"),this.renderTask=wl({plan:Zl,reset:$l}),this.renderTask.context={view:this}}function Yl(t,e,n){if(t&&(t.trigger(e,n),t.isGroup)&&(!(o=t)||!o.__highDownDispatcher))for(var i=0,r=t.childCount();i<r;i++)Yl(t.childAt(i),e,n);var o}function jl(t,e,n){var i,r=Ui(t,e),o=e&&null!=e.highlightKey?(e=e.highlightKey,i=null==(i=Jo[e])&&Qo<=32?Jo[e]=Qo++:i):null;null!=r?k(Bi(r),(function(e){Yl(t.getItemGraphicEl(e),n,o)})):t.eachItemGraphicEl((function(t){Yl(t,n,o)}))}function Zl(t){return Ul(t.model)}function $l(t){var e=t.model,n=t.ecModel,i=t.api,r=t.payload,o=e.pipelineContext.progressiveRender,a=(t=t.view,r&&Xl(r).updateMethod);return"render"!==(o=o?"incrementalPrepareRender":a&&t[a]?a:"render")&&t[o](e,n,i,r),Kl[o]}(wi=ql.prototype={type:"chart",init:function(t,e){},render:function(t,e,n,i){},highlight:function(t,e,n,i){jl(t.getData(),i,"emphasis")},downplay:function(t,e,n,i){jl(t.getData(),i,"normal")},remove:function(t,e){this.group.removeAll()},dispose:function(){},incrementalPrepareRender:null,incrementalRender:null,updateTransform:null,filterForExposedEvent:null}).updateView=wi.updateLayout=wi.updateVisual=function(t,e,n,i){this.render(t,e,n,i)},Ji(ql,["dispose"]),rr(ql,{registerWhenExtend:!0}),ql.markUpdateMethod=function(t,e){Xl(t).updateMethod=e};var Kl={incrementalPrepareRender:{progress:function(t,e){e.view.incrementalRender(t,e.model,e.ecModel,e.api,e.payload)}},render:{forceFirstProgress:!0,progress:function(t,e){e.view.render(e.model,e.ecModel,e.api,e.payload)}}};lr={createOnAllSeries:!0,performRawSeries:!0,reset:function(t,e){var n=t.getData(),i=(t.visualColorAccessPath||"itemStyle.color").split("."),r=t.get(i),o=!P(r)||r instanceof Xo?null:r,a=(r&&!o||(r=t.getColorFromPalette(t.name,null,e.getSeriesCount())),n.setVisual("color",r),(t.visualBorderColorAccessPath||"itemStyle.borderColor").split("."));if(r=t.get(a),n.setVisual("borderColor",r),!e.isSeriesFiltered(t))return o&&n.each((function(e){n.setItemVisual(e,"color",o(t.getDataParams(e)))})),{dataEach:n.hasItemOption?function(t,e){var n=t.getItemModel(e),r=n.get(i,!0);n=n.get(a,!0),null!=r&&t.setItemVisual(e,"color",r),null!=n&&t.setItemVisual(e,"borderColor",n)}:null}}};var Ql={legend:{selector:{all:"全选",inverse:"反选"}},toolbox:{brush:{title:{rect:"矩形选择",polygon:"圈选",lineX:"横向选择",lineY:"纵向选择",keep:"保持选择",clear:"清除选择"}},dataView:{title:"数据视图",lang:["数据视图","关闭","刷新"]},dataZoom:{title:{zoom:"区域缩放",back:"区域缩放还原"}},magicType:{title:{line:"切换为折线图",bar:"切换为柱状图",stack:"切换为堆叠",tiled:"切换为平铺"}},restore:{title:"还原"},saveAsImage:{title:"保存为图片",lang:["右键另存为图片"]}},series:{typeNames:{pie:"饼图",bar:"柱状图",line:"折线图",scatter:"散点图",effectScatter:"涟漪散点图",radar:"雷达图",tree:"树图",treemap:"矩形树图",boxplot:"箱型图",candlestick:"K线图",k:"K线图",heatmap:"热力图",map:"地图",parallel:"平行坐标图",lines:"线图",graph:"关系图",sankey:"桑基图",funnel:"漏斗图",gauge:"仪表盘图",pictorialBar:"象形柱图",themeRiver:"主题河流图",sunburst:"旭日图"}},aria:{general:{withTitle:"这是一个关于“{title}”的图表。",withoutTitle:"这是一个图表，"},series:{single:{prefix:"",withName:"图表类型是{seriesType}，表示{seriesName}。",withoutName:"图表类型是{seriesType}。"},multiple:{prefix:"它由{seriesCount}个图表系列组成。",withName:"第{seriesId}个系列是一个表示{seriesName}的{seriesType}，",withoutName:"第{seriesId}个系列是一个{seriesType}，",separator:{middle:"；",end:"。"}}},data:{allData:"其数据是——",partialData:"其中，前{displayCnt}项是——",withName:"{name}的数据是{value}",withoutName:"{value}",separator:{middle:"，",end:""}}}},Jl=Math.PI;function th(t,e,n,i){this.ecInstance=t,this.api=e,this.unfinished,n=this._dataProcessorHandlers=n.slice(),i=this._visualHandlers=i.slice(),this._allHandlers=n.concat(i),this._stageTaskMap=K()}function eh(t,e,n,i,r){var o;function a(t,e){return t.setDirty&&(!t.dirtyMap||t.dirtyMap.get(e.__pipeline.id))}r=r||{},k(e,(function(e,s){var l,h,u,c,d;r.visualType&&r.visualType!==e.visualType||(l=(h=t._stageTaskMap.get(e.uid)).seriesTaskMap,(h=h.overallTask)?((c=h.agentStubMap).each((function(t){a(r,t)&&(t.dirty(),u=!0)})),u&&h.dirty(),nh(h,i),d=t.getPerformArgs(h,r.block),c.each((function(t){t.perform(d)})),o|=h.perform(d)):l&&l.each((function(s,l){a(r,s)&&s.dirty();var h=t.getPerformArgs(s,r.block);h.skip=!e.performRawSeries&&n.isSeriesFiltered(s.context.model),nh(s,i),o|=s.perform(h)})))})),t.unfinished|=o}(ka=th.prototype).restoreData=function(t,e){t.restoreData(e),this._stageTaskMap.each((function(t){(t=t.overallTask)&&t.dirty()}))},ka.getPerformArgs=function(t,e){var n,i;if(t.__pipeline)return i=(n=this._pipelineMap.get(t.__pipeline.id)).context,{step:e=!e&&n.progressiveEnabled&&(!i||i.progressiveRender)&&t.__idxInPipeline>n.blockIndex?n.step:null,modBy:null!=(t=i&&i.modDataCount)?Math.ceil(t/e):null,modDataCount:t}},ka.getPipeline=function(t){return this._pipelineMap.get(t)},ka.updateStreamModes=function(t,e){var n=this._pipelineMap.get(t.uid),i=t.getData().count(),r=(e=n.progressiveEnabled&&e.incrementalPrepareRender&&i>=n.threshold,t.get("large")&&i>=t.get("largeThreshold"));i="mod"===t.get("progressiveChunkMode")?i:null,t.pipelineContext=n.context={progressiveRender:e,modDataCount:i,large:r}},ka.restorePipelines=function(t){var e=this,n=e._pipelineMap=K();t.eachSeries((function(t){var i=t.getProgressive(),r=t.uid;n.set(r,{id:r,head:null,tail:null,threshold:t.getProgressiveThreshold(),progressiveEnabled:i&&!(t.preventIncremental&&t.preventIncremental()),blockIndex:-1,step:Math.round(i||700),count:0}),dh(e,t,t.dataTask)}))},ka.prepareStageTasks=function(){var t=this._stageTaskMap,e=this.ecInstance.getModel(),n=this.api;k(this._allHandlers,(function(i){var r,o,a,s,l,h,u,c,d,f,p,g,m,y,v,_=t.get(i.uid)||t.set(i.uid,[]);function x(t){var e=t.uid;(e=l.get(e)||l.set(e,wl({plan:sh,reset:lh,count:ch}))).context={model:t,ecModel:a,api:s,useClearVisual:o.isVisual&&!o.isLayout,plan:o.plan,reset:o.reset,scheduler:r},dh(r,t,e)}function w(t){var e=t.uid,n=p.get(e);n||(n=p.set(e,wl({reset:rh,onDirty:ah})),f.dirty()),n.context={model:t,overallProgress:m,modifyOutputEnd:y},n.agent=f,n.__block=m,dh(u,t,n)}i.reset&&(r=this,o=i,a=e,s=n,l=(c=_).seriesTaskMap||(c.seriesTaskMap=K()),c=o.seriesType,d=o.getTargetSeries,o.createOnAllSeries?a.eachRawSeries(x):c?a.eachRawSeriesByType(c,x):d&&d(a,s).each(x),h=r._pipelineMap,l.each((function(t,e){h.get(e)||(t.dispose(),l.removeKey(e))}))),i.overallReset&&(u=this,c=i,d=e,i=n,(f=(_=_).overallTask=_.overallTask||wl({reset:ih})).context={ecModel:d,api:i,overallReset:c.overallReset,scheduler:u},p=f.agentStubMap=f.agentStubMap||K(),_=c.seriesType,g=c.getTargetSeries,m=!0,y=c.modifyOutputEnd,_?d.eachRawSeriesByType(_,w):g?g(d,i).each(w):(m=!1,k(d.getSeries(),w)),v=u._pipelineMap,p.each((function(t,e){v.get(e)||(t.dispose(),f.dirty(),p.removeKey(e))})))}),this)},ka.prepareView=function(t,e,n,i){var r=t.renderTask,o=r.context;o.model=e,o.ecModel=n,o.api=i,r.__block=!t.incrementalPrepareRender,dh(this,e,r)},ka.performDataProcessorTasks=function(t,e){eh(this,this._dataProcessorHandlers,t,e,{block:!0})},ka.performVisualTasks=function(t,e,n){eh(this,this._visualHandlers,t,e,n)},ka.performSeriesTasks=function(t){var e;t.eachSeries((function(t){e|=t.dataTask.perform()})),this.unfinished|=e},ka.plan=function(){this._pipelineMap.each((function(t){var e=t.tail;do{if(e.__block){t.blockIndex=e.__idxInPipeline;break}}while(e=e.getUpstream())}))};var nh=ka.updatePayload=function(t,e){"remain"!==e&&(t.context.payload=e)};function ih(t){t.overallReset(t.ecModel,t.api,t.payload)}function rh(t,e){return t.overallProgress&&oh}function oh(){this.agent.dirty(),this.getDownstream().dirty()}function ah(){this.agent&&this.agent.dirty()}function sh(t){return t.plan&&t.plan(t.model,t.ecModel,t.api,t.payload)}function lh(t){return t.useClearVisual&&t.data.clearAllVisual(),1<(t=t.resetDefines=Bi(t.reset(t.model,t.ecModel,t.api,t.payload))).length?I(t,(function(t,e){return uh(e)})):hh}var hh=uh(0);function uh(t){return function(e,n){var i=n.data,r=n.resetDefines[t];if(r&&r.dataEach)for(var o=e.start;o<e.end;o++)r.dataEach(i,o);else r&&r.progress&&r.progress(e,i)}}function ch(t){return t.data.count()}function dh(t,e,n){e=e.uid,(t=t._pipelineMap.get(e)).head||(t.head=n),t.tail&&t.tail.pipe(n),(t.tail=n).__idxInPipeline=t.count++,n.__pipeline=t}th.wrapStageHandler=function(t,e){return(t=P(t)?{overallReset:t,seriesType:function(t){fh=null;try{t(ph,gh)}catch(t){}return fh}(t)}:t).uid=Pa("stageHandler"),e&&(t.visualType=e),t};var fh,ph={},gh={};function mh(t,e){for(var n in e.prototype)t[n]=Q}function yh(){return{axisLine:{lineStyle:{color:vh}},axisTick:{lineStyle:{color:vh}},axisLabel:{textStyle:{color:vh}},splitLine:{lineStyle:{type:"dashed",color:"#aaa"}},splitArea:{areaStyle:{color:vh}}}}mh(ph,Es),mh(gh,Fs),ph.eachSeriesByType=ph.eachRawSeriesByType=function(t){fh=t},ph.eachComponent=function(t){"series"===t.mainType&&t.subType&&(fh=t.subType)},Ta={color:Sa=["#37A2DA","#32C5E9","#67E0E3","#9FE6B8","#FFDB5C","#ff9f7f","#fb7293","#E062AE","#E690D1","#e7bcf3","#9d96f5","#8378EA","#96BFFF"],colorLayer:[["#37A2DA","#ffd85c","#fd7b5f"],["#37A2DA","#67E0E3","#FFDB5C","#ff9f7f","#E062AE","#9d96f5"],["#37A2DA","#32C5E9","#9FE6B8","#FFDB5C","#ff9f7f","#fb7293","#e7bcf3","#8378EA","#96BFFF"],Sa]};var vh="#eee";(ka={color:wi=["#dd6b66","#759aa0","#e69d87","#8dc1a9","#ea7e53","#eedd78","#73a373","#73b9bc","#7289ab","#91ca8c","#f49f42"],backgroundColor:"#333",tooltip:{axisPointer:{lineStyle:{color:vh},crossStyle:{color:vh},label:{color:"#000"}}},legend:{textStyle:{color:vh}},textStyle:{color:vh},title:{textStyle:{color:vh}},toolbox:{iconStyle:{normal:{borderColor:vh}}},dataZoom:{textStyle:{color:vh}},visualMap:{textStyle:{color:vh}},timeline:{lineStyle:{color:vh},itemStyle:{normal:{color:wi[1]}},label:{normal:{textStyle:{color:vh}}},controlStyle:{normal:{color:vh,borderColor:vh}}},timeAxis:yh(),logAxis:yh(),valueAxis:yh(),categoryAxis:yh(),line:{symbol:"circle"},graph:{color:wi},gauge:{title:{textStyle:{color:vh}}},candlestick:{itemStyle:{normal:{color:"#FD1050",color0:"#0CF49B",borderColor:"#FD1050",borderColor0:"#0CF49B"}}}}).categoryAxis.splitLine.show=!1,cs.extend({type:"dataset",defaultOption:{seriesLayoutBy:"column",sourceHeader:null,dimensions:null,source:null},optionUpdated:function(){var t=this.option.source,e=xs;if(N(t))e=ws;else if(O(t)){0===t.length&&(e=ys);for(var n=0,i=t.length;n<i;n++){var r=t[n];if(null!=r){if(O(r)){e=ys;break}if(z(r)){e=vs;break}}}}else if(z(t)){for(var o in t)if(t.hasOwnProperty(o)&&T(t[o])){e=_s;break}}else if(null!=t)throw new Error("Invalid data");Ts(this).sourceFormat=e}}),Wl.extend({type:"dataset"}),po.extend({type:"ellipse",shape:{cx:0,cy:0,rx:0,ry:0},buildPath:function(t,e){var n=e.cx,i=e.cy,r=e.rx,o=(e=e.ry,.5522848*r),a=.5522848*e;t.moveTo(n-r,i),t.bezierCurveTo(n-r,i-a,n-o,i-e,n,i-e),t.bezierCurveTo(n+o,i-e,n+r,i-a,n+r,i),t.bezierCurveTo(n+r,i+a,n+o,i+e,n,i+e),t.bezierCurveTo(n-o,i+e,n-r,i+a,n-r,i),t.closePath()}});var _h=K(),xh={geoJSON:function(t){var e=t.source;t.geoJSON=E(e)?"undefined"!=typeof JSON&&JSON.parse?JSON.parse(e):new Function("return ("+e+");")():e},svg:function(t){t.svgXML=function(t){for(9===(t=E(t)?(new DOMParser).parseFromString(t,"text/xml"):t).nodeType&&(t=t.firstChild);"svg"!==t.nodeName.toLowerCase()||1!==t.nodeType;)t=t.nextSibling;return t}(t.source)}},wh=U,bh=k,Mh=P,Sh=z,Ch=cs.parseClassType,Th={zrender:"4.3.2"},kh=(Sa={PROCESSOR:{FILTER:1e3,SERIES_FILTER:800,STATISTIC:5e3},VISUAL:{LAYOUT:1e3,PROGRESSIVE_LAYOUT:1100,GLOBAL:2e3,CHART:3e3,POST_CHART_LAYOUT:3500,COMPONENT:4e3,BRUSH:5e3}},"__flagInMainProcess"),Ih="__optionUpdated",Dh=/^[a-zA-Z0-9_]+$/;function Ah(t,e){return function(n,i,r){!e&&this._disposed?Yh(this.id):(n=n&&n.toLowerCase(),ft.prototype[t].call(this,n,i,r))}}function Lh(){ft.call(this)}function Oh(t,n,r){r=r||{},"string"==typeof n&&(n=nu[n]),this.id,this.group,this._dom=t;var o,a,s,l="canvas";function h(t,e){return t.__prio-e.__prio}e&&(l=("undefined"==typeof window?i:window).__ECHARTS__DEFAULT__RENDERER__||l),t=this._zr=Oi(t,{renderer:r.renderer||l,devicePixelRatio:r.devicePixelRatio,width:r.width,height:r.height}),this._throttledZrFlush=function(t,e,n){var i,r,o,a,s,l=0,h=0,u=null;function c(){h=(new Date).getTime(),u=null,t.apply(o,a||[])}function d(){i=(new Date).getTime(),o=this,a=arguments;var t=s||e,d=s||n;s=null,r=i-(d?l:h)-t,clearTimeout(u),d?u=setTimeout(c,t):0<=r?c():u=setTimeout(c,-r),l=i}return e=e||0,d.clear=function(){u&&(clearTimeout(u),u=null)},d.debounceNextCall=function(t){s=t},d}(A(t.flush,t),17),(n=y(n))&&sl(n,!0),this._theme=n,this._chartsViews=[],this._chartsMap={},this._componentsViews=[],this._componentsMap={},this._coordSysMgr=new Hs,r=this._api=(l=(o=this)._coordSysMgr,_(new Fs(o),{getCoordinateSystems:A(l.getCoordinateSystems,l),getComponentByElement:function(t){for(;t;){var e=t.__ecComponentInfo;if(null!=e)return o._model.getComponent(e.mainType,e.index);t=t.parent}}})),Ue(eu,h),Ue(Qh,h),this._scheduler=new th(this,r,Qh,eu),ft.call(this,this._ecEventProcessor=new Zh),this._messageCenter=new Lh,this._initEvents(),this.resize=A(this.resize,this),this._pendingActions=[],t.animation.on("frame",this._onframe,this),s=this,(a=t).on("rendered",(function(){s.trigger("rendered"),!a.animation.isFinished()||s[Ih]||s._scheduler.unfinished||s._pendingActions.length||s.trigger("finished")})),j(this)}function Ph(t,n,i){if(this._disposed)Yh(this.id);else{var r=this._model,o=this._coordSysMgr.getCoordinateSystems();n=ji(r,n);for(var a=0;a<o.length;a++){var s=o[a];if(s[t]&&null!=(s=s[t](r,n,i)))return s}e&&console.warn("No coordinate system that supports "+t+" found by the given finder.")}}Lh.prototype.on=Ah("on",!0),Lh.prototype.off=Ah("off",!0),Lh.prototype.one=Ah("one",!0),C(Lh,ft),(wi=Oh.prototype)._onframe=function(){if(!this._disposed){var t=this._scheduler;if(this[Ih]){var e=this[Ih].silent;this[kh]=!0,zh(this),Eh.update.call(this),this[kh]=!1,this[Ih]=!1,Fh.call(this,e),Vh.call(this,e)}else if(t.unfinished){var n=1,i=this._model;this._api,t.unfinished=!1;do{var r=+new Date}while(t.performSeriesTasks(i),t.performDataProcessorTasks(i),Nh(this,i),t.performVisualTasks(i),Xh(this,this._model,0,"remain"),0<(n-=+new Date-r)&&t.unfinished);t.unfinished||this._zr.flush()}}},wi.getDom=function(){return this._dom},wi.getZr=function(){return this._zr},wi.setOption=function(t,n,i){var r,o,a;e&&wh(!this[kh],"`setOption` should not be called during main process."),this._disposed?Yh(this.id):(Sh(n)&&(i=n.lazyUpdate,r=n.silent,n=n.notMerge),this[kh]=!0,this._model&&!n||(n=new Ys(this._api),o=this._theme,(a=this._model=new Es).scheduler=this._scheduler,a.init(null,null,o,n)),this._model.setOption(t,Jh),i?(this[Ih]={silent:r},this[kh]=!1):(zh(this),Eh.update.call(this),this._zr.flush(),this[Ih]=!1,this[kh]=!1,Fh.call(this,r),Vh.call(this,r)))},wi.setTheme=function(){console.error("ECharts#setTheme() is DEPRECATED in ECharts 3.0")},wi.getModel=function(){return this._model},wi.getOption=function(){return this._model&&this._model.getOption()},wi.getWidth=function(){return this._zr.getWidth()},wi.getHeight=function(){return this._zr.getHeight()},wi.getDevicePixelRatio=function(){return this._zr.painter.dpr||window.devicePixelRatio||1},wi.getRenderedCanvas=function(t){if(o.canvasSupported)return(t=t||{}).pixelRatio=t.pixelRatio||1,t.backgroundColor=t.backgroundColor||this._model.get("backgroundColor"),this._zr.painter.getRenderedCanvas(t)},wi.getSvgDataURL=function(){var t;if(o.svgSupported)return k((t=this._zr).storage.getDisplayList(),(function(t){t.stopAnimation(!0)})),t.painter.toDataURL()},wi.getDataURL=function(t){var e,n,i,r;if(!this._disposed)return r=(t=t||{}).excludeComponents,e=this._model,n=[],i=this,bh(r,(function(t){e.eachComponent({mainType:t},(function(t){(t=i._componentsMap[t.__viewId]).group.ignore||(n.push(t),t.group.ignore=!0)}))})),r="svg"===this._zr.painter.getType()?this.getSvgDataURL():this.getRenderedCanvas(t).toDataURL("image/"+(t&&t.type||"png")),bh(n,(function(t){t.group.ignore=!1})),r;Yh(this.id)},wi.getConnectedDataURL=function(t){var e,n,i,r,a,s,l,h,u,c,d,f,p,g,m;if(this._disposed)Yh(this.id);else if(o.canvasSupported)return e="svg"===t.type,n=this.group,i=Math.min,r=Math.max,ou[n]?(s=a=1/0,h=l=-1/0,u=[],c=t&&t.pixelRatio||1,k(ru,(function(o,c){var d;o.group===n&&(d=e?o.getZr().painter.getSvgDom().innerHTML:o.getRenderedCanvas(y(t)),o=o.getDom().getBoundingClientRect(),a=i(o.left,a),s=i(o.top,s),l=r(o.right,l),h=r(o.bottom,h),u.push({dom:d,left:o.left,top:o.top}))})),d=(l*=c)-(a*=c),f=(h*=c)-(s*=c),p=b(),(g=Oi(p,{renderer:e?"svg":"canvas"})).resize({width:d,height:f}),e?(m="",bh(u,(function(t){var e=t.left-a,n=t.top-s;m+='<g transform="translate('+e+","+n+')">'+t.dom+"</g>"})),g.painter.getSvgRoot().innerHTML=m,t.connectedBackgroundColor&&g.painter.setBackgroundColor(t.connectedBackgroundColor),g.refreshImmediately(),g.painter.toDataURL()):(t.connectedBackgroundColor&&g.add(new Fo({shape:{x:0,y:0,width:d,height:f},style:{fill:t.connectedBackgroundColor}})),bh(u,(function(t){t=new ri({style:{x:t.left*c-a,y:t.top*c-s,image:t.dom}}),g.add(t)})),g.refreshImmediately(),p.toDataURL("image/"+(t&&t.type||"png")))):this.getDataURL(t)},wi.convertToPixel=L(Ph,"convertToPixel"),wi.convertFromPixel=L(Ph,"convertFromPixel"),wi.containPixel=function(t,n){var i;if(!this._disposed)return k(t=ji(this._model,t),(function(t,r){0<=r.indexOf("Models")&&k(t,(function(t){var o=t.coordinateSystem;o&&o.containPoint?i|=!!o.containPoint(n):"seriesModels"===r?(o=this._chartsMap[t.__viewId])&&o.containPoint?i|=o.containPoint(n,t):e&&console.warn(r+": "+(o?"The found component do not support containPoint.":"No view mapping to the found component.")):e&&console.warn(r+": containPoint is not supported")}),this)}),this),!!i;Yh(this.id)},wi.getVisual=function(t,n){var i=(t=ji(this._model,t,{defaultMainType:"series"})).seriesModel;return!e||i||console.warn("There is no specified seires model"),i=i.getData(),null!=(t=t.hasOwnProperty("dataIndexInside")?t.dataIndexInside:t.hasOwnProperty("dataIndex")?i.indexOfRawIndex(t.dataIndex):null)?i.getItemVisual(t,n):i.getVisual(n)},wi.getViewOfComponentModel=function(t){return this._componentsMap[t.__viewId]},wi.getViewOfSeriesModel=function(t){return this._chartsMap[t.__viewId]};var Eh={prepareAndUpdate:function(t){zh(this),Eh.update.call(this,t)},update:function(t){var e=this._model,n=this._api,i=this._zr,r=this._coordSysMgr,a=this._scheduler;e&&(a.restoreData(e,t),a.performSeriesTasks(e),r.create(e,n),a.performDataProcessorTasks(e,t),Nh(this,e),r.update(e,n),Wh(e),a.performVisualTasks(e,t),Gh(this,e,n,t),r=e.get("backgroundColor")||"transparent",o.canvasSupported?i.setBackgroundColor(r):(r=pe(a=de(r),"rgb"),0===a[3]&&(r="transparent")),Uh(e,n))},updateTransform:function(t){var e,n,i=this._model,r=this,o=this._api;i&&(e=[],i.eachComponent((function(n,a){var s=r.getViewOfComponentModel(a);s&&s.__alive&&(!s.updateTransform||(a=s.updateTransform(a,i,o,t))&&a.update)&&e.push(s)})),n=K(),i.eachSeries((function(e){var a=r._chartsMap[e.__viewId];(!a.updateTransform||(a=a.updateTransform(e,i,o,t))&&a.update)&&n.set(e.uid,1)})),Wh(i),this._scheduler.performVisualTasks(i,t,{setDirty:!0,dirtyMap:n}),Xh(r,i,0,t,n),Uh(i,this._api))},updateView:function(t){var e=this._model;e&&(ql.markUpdateMethod(t,"updateView"),Wh(e),this._scheduler.performVisualTasks(e,t,{setDirty:!0}),Gh(this,this._model,this._api,t),Uh(e,this._api))},updateVisual:function(t){Eh.update.call(this,t)},updateLayout:function(t){Eh.update.call(this,t)}};function zh(t){var e=t._model,n=t._scheduler;n.restorePipelines(e),n.prepareStageTasks(),Hh(t,"component",e,n),Hh(t,"chart",e,n),n.plan()}function Rh(t,e,n,i,r){var o,a,s=t._model;function l(i){i&&i.__alive&&i[e]&&i[e](i.__model,s,t._api,n)}i?((o={})[i+"Id"]=n[i+"Id"],o[i+"Index"]=n[i+"Index"],o[i+"Name"]=n[i+"Name"],o={mainType:i,query:o},r&&(o.subType=r),null!=(a=n.excludeSeriesId)&&(a=K(Bi(a))),s&&s.eachComponent(o,(function(e){a&&null!=a.get(e.id)||l(t["series"===i?"_chartsMap":"_componentsMap"][e.__viewId])}),t)):bh(t._componentsViews.concat(t._chartsViews),l)}function Nh(t,e){var n=t._chartsMap,i=t._scheduler;e.eachSeries((function(t){i.updateStreamModes(t,n[t.__viewId])}))}function Bh(t,e){var n,i=t.type,r=t.escapeConnect,o=$h[i],a=o.actionInfo,s=(l=(a.update||"update").split(":")).pop(),l=null!=l[0]&&Ch(l[0]),h=(this[kh]=!0,[t]),u=!1,c=(t.batch&&(u=!0,h=I(t.batch,(function(e){return(e=x(_({},e),t)).batch=null,e}))),[]),d="highlight"===i||"downplay"===i;bh(h,(function(t){(n=(n=o.action(t,this._model,this._api))||_({},t)).type=a.event||n.type,c.push(n),d?Rh(this,s,t,"series"):l&&Rh(this,s,t,l.main,l.sub)}),this),"none"===s||d||l||(this[Ih]?(zh(this),Eh.update.call(this,t),this[Ih]=!1):Eh[s].call(this,t)),n=u?{type:a.event||i,escapeConnect:r,batch:c}:c[0],this[kh]=!1,e||this._messageCenter.trigger(n.type,n)}function Fh(t){for(var e=this._pendingActions;e.length;){var n=e.shift();Bh.call(this,n,t)}}function Vh(t){t||this.trigger("updated")}function Hh(t,n,i,r){for(var o="component"===n,a=o?t._componentsViews:t._chartsViews,s=o?t._componentsMap:t._chartsMap,l=t._zr,h=t._api,u=0;u<a.length;u++)a[u].__alive=!1;function c(t){var n,u,c="_ec_"+t.id+"_"+t.type,d=s[c];d||(n=Ch(t.type),u=o?Wl.getClass(n.main,n.sub):ql.getClass(n.sub),e&&wh(u,n.sub+" does not exist."),(d=new u).init(i,h),s[c]=d,a.push(d),l.add(d.group)),t.__viewId=d.__id=c,d.__alive=!0,d.__model=t,d.group.__ecComponentInfo={mainType:t.mainType,index:t.componentIndex},o||r.prepareView(d,t,i,h)}for(o?i.eachComponent((function(t,e){"series"!==t&&c(e)})):i.eachSeries(c),u=0;u<a.length;){var d=a[u];d.__alive?u++:(o||d.renderTask.dispose(),l.remove(d.group),d.dispose(i,h),a.splice(u,1),delete s[d.__id],d.__id=d.group.__ecComponentInfo=null)}}function Wh(t){t.clearColorPalette(),t.eachSeries((function(t){t.clearColorPalette()}))}function Gh(t,e,n,i){var r,o,a;r=e,o=n,a=i,bh(t._componentsViews,(function(t){var e=t.__model;t.render(e,r,o,a),jh(e,t)})),bh(t._chartsViews,(function(t){t.__alive=!1})),Xh(t,e,0,i),bh(t._chartsViews,(function(t){t.__alive||t.remove(e,n)}))}function Xh(t,n,i,r,a){var s,l,h,u,c,d=t._scheduler;n.eachSeries((function(n){var i=t._chartsMap[n.__viewId],l=(i.__alive=!0,i.renderTask),h=(d.updatePayload(l,r),a&&a.get(n.uid)&&l.dirty(),s|=l.perform(d.getPerformArgs(l)),i.group.silent=!!n.get("silent"),jh(n,i),l=n,n=i,l.get("blendMode")||null);e&&!o.canvasSupported&&h&&"source-over"!==h&&console.warn("Only canvas support blendMode"),n.group.traverse((function(t){t.isGroup||t.style.blend!==h&&t.setStyle("blend",h),t.eachPendingDisplayable&&t.eachPendingDisplayable((function(t){t.setStyle("blend",h)}))}))})),d.unfinished|=s,h=n,u=(l=t)._zr.storage,c=0,u.traverse((function(t){c++})),c>h.get("hoverLayerThreshold")&&!o.node&&h.eachSeries((function(t){t.preventUsingHoverLayer||(t=l._chartsMap[t.__viewId]).__alive&&t.group.traverse((function(t){t.useHoverLayer=!0}))})),function(t,e){var n,i,r,o,a,s=e.getModel("aria");function l(t,e){var n;return"string"!=typeof t?t:(n=t,k(e,(function(t,e){n=n.replace(new RegExp("\\{\\s*"+e+"\\s*\\}","g"),t)})),n)}function h(t){var e=s.get(t);if(null!=e)return e;for(var n=t.split("."),i=Ql.aria,r=0;r<n.length;++r)i=i[n[r]];return i}s.get("show")&&(s.get("description")?t.setAttribute("aria-label",s.get("description")):(n=0,e.eachSeries((function(t,e){++n}),this),i=s.get("data.maxCount")||10,o=s.get("series.maxCount")||10,r=Math.min(n,o),n<1||(o=(o=function(){var t=e.getModel("title").option;return t&&t.length&&(t=t[0]),t&&t.text}())?l(h("general.withTitle"),{title:o}):h("general.withoutTitle"),a=[],o+=l(h(1<n?"series.multiple.prefix":"series.single.prefix"),{seriesCount:n}),e.eachSeries((function(t,e){if(e<r){e=t.get("name");var o="series."+(1<n?"multiple":"single")+".";e=l(e=h(e?o+"withName":o+"withoutName"),{seriesId:t.seriesIndex,seriesName:t.get("name"),seriesType:(o=t.subType,Ql.series.typeNames[o]||"自定义图")});for(var s,u,c=t.getData(),d=((window.data=c).count()>i?e+=l(h("data.partialData"),{displayCnt:i}):e+=h("data.allData"),[]),f=0;f<c.count();f++)f<i&&(s=c.getName(f),u=_l(c,f),d.push(l(h(s?"data.withName":"data.withoutName"),{name:s,value:u})));e+=d.join(h("data.separator.middle"))+h("data.separator.end"),a.push(e)}})),o+=a.join(h("series.multiple.separator.middle"))+h("series.multiple.separator.end"),t.setAttribute("aria-label",o))))}(t._zr.dom,n)}function Uh(t,e){bh(tu,(function(n){n(t,e)}))}wi.resize=function(t){var n;e&&wh(!this[kh],"`resize` should not be called during main process."),this._disposed?Yh(this.id):(this._zr.resize(t),n=this._model,this._loadingFX&&this._loadingFX.resize(),n&&(n=n.resetOption("media"),t=t&&t.silent,this[kh]=!0,n&&zh(this),Eh.update.call(this),this[kh]=!1,Fh.call(this,t),Vh.call(this,t)))},wi.showLoading=function(t,n){var i;this._disposed?Yh(this.id):(Sh(t)&&(n=t,t=""),t=t||"default",this.hideLoading(),iu[t]?(n=iu[t](this._api,n),i=this._zr,this._loadingFX=n,i.add(n)):e&&console.warn("Loading effects "+t+" not exists."))},wi.hideLoading=function(){this._disposed?Yh(this.id):(this._loadingFX&&this._zr.remove(this._loadingFX),this._loadingFX=null)},wi.makeActionFromEvent=function(t){var e=_({},t);return e.type=Kh[t.type],e},wi.dispatchAction=function(t,e){this._disposed?Yh(this.id):(Sh(e)||(e={silent:!!e}),$h[t.type]&&this._model&&(this[kh]?this._pendingActions.push(t):(Bh.call(this,t,e.silent),e.flush?this._zr.flush(!0):!1!==e.flush&&o.browser.weChat&&this._throttledZrFlush(),Fh.call(this,e.silent),Vh.call(this,e.silent))))},wi.appendData=function(t){var n;this._disposed?Yh(this.id):(n=t.seriesIndex,n=this.getModel().getSeriesByIndex(n),e&&wh(t.data&&n),n.appendData(t),this._scheduler.unfinished=!0)},wi.on=Ah("on",!1),wi.off=Ah("off",!1),wi.one=Ah("one",!1);var qh=["click","dblclick","mouseover","mouseout","mousemove","mousedown","mouseup","globalout","contextmenu"];function Yh(t){e&&console.warn("Instance "+t+" has been disposed")}function jh(t,e){var n=t.get("z"),i=t.get("zlevel");e.group.traverse((function(t){"group"!==t.type&&(null!=n&&(t.z=n),null!=i)&&(t.zlevel=i)}))}function Zh(){this.eventInfo}wi._initEvents=function(){bh(qh,(function(t){function n(n){var i,r,o,a=this.getModel(),s=n.target,l="globalout"===t;l?i={}:s&&null!=s.dataIndex?i=(o=s.dataModel||a.getSeriesByIndex(s.seriesIndex))&&o.getDataParams(s.dataIndex,s.dataType,s)||{}:s&&s.eventData&&(i=_({},s.eventData)),i&&(o=i.componentType,r=i.componentIndex,"markLine"!==o&&"markPoint"!==o&&"markArea"!==o||(o="series",r=i.seriesIndex),o=(a=o&&null!=r&&a.getComponent(o,r))&&this["series"===a.mainType?"_chartsMap":"_componentsMap"][a.__viewId],!e||l||a&&o||console.warn("model or view can not be found by params"),i.event=n,i.type=t,this._ecEventProcessor.eventInfo={targetEl:s,packedEvent:i,model:a,view:o},this.trigger(t,i))}n.zrEventfulCallAtLast=!0,this._zr.on(t,n,this)}),this),bh(Kh,(function(t,e){this._messageCenter.on(e,(function(t){this.trigger(e,t)}),this)}),this)},wi.isDisposed=function(){return this._disposed},wi.clear=function(){this._disposed?Yh(this.id):this.setOption({series:[]},!0)},wi.dispose=function(){var t,e;this._disposed?Yh(this.id):(this._disposed=!0,$i(this.getDom(),lu,""),t=this._api,e=this._model,bh(this._componentsViews,(function(n){n.dispose(e,t)})),bh(this._chartsViews,(function(n){n.dispose(e,t)})),this._zr.dispose(),delete ru[this.id])},C(Oh,ft),Zh.prototype={constructor:Zh,normalizeQuery:function(t){var e,n,i,r={},o={},a={};return E(t)?(e=Ch(t),r.mainType=e.main||null,r.subType=e.sub||null):(n=["Index","Name","Id"],i={name:1,dataIndex:1,dataType:1},k(t,(function(t,e){for(var s=!1,l=0;l<n.length;l++){var h=n[l],u=e.lastIndexOf(h);0<u&&u===e.length-h.length&&"data"!==(u=e.slice(0,u))&&(r.mainType=u,r[h.toLowerCase()]=t,s=!0)}i.hasOwnProperty(e)&&(o[e]=t,s=!0),s||(a[e]=t)}))),{cptQuery:r,dataQuery:o,otherQuery:a}},filter:function(t,e,n){var i,r,o,a,s,l=this.eventInfo;return!l||(i=l.targetEl,r=l.packedEvent,o=l.model,l=l.view,!o)||!l||(a=e.cptQuery,s=e.dataQuery,h(a,o,"mainType")&&h(a,o,"subType")&&h(a,o,"index","componentIndex")&&h(a,o,"name")&&h(a,o,"id")&&h(s,r,"name")&&h(s,r,"dataIndex")&&h(s,r,"dataType")&&(!l.filterForExposedEvent||l.filterForExposedEvent(t,e.otherQuery,i,r)));function h(t,e,n,i){return null==t[n]||e[i||n]===t[n]}},afterTrigger:function(){this.eventInfo=null}};var $h={},Kh={},Qh=[],Jh=[],tu=[],eu=[],nu={},iu={},ru={},ou={},au=+new Date,su=+new Date,lu="_echarts_instance_";function hu(t){ou[t]=!1}function uu(t){return ru[(e=lu,(t=t).getAttribute?t.getAttribute(e):t[e])];var e}function cu(t,e){nu[t]=e}function du(t){Jh.push(t)}function fu(t,e){yu(Qh,t,e,1e3)}function pu(t,e,n){"function"==typeof e&&(n=e,e="");var i=Sh(t)?t.type:[t,t={event:e}][0];t.event=(t.event||i).toLowerCase(),e=t.event,wh(Dh.test(i)&&Dh.test(e)),$h[i]||($h[i]={action:n,actionInfo:t}),Kh[e]=i}function gu(t,e){yu(eu,t,e,1e3,"layout")}function mu(t,e){yu(eu,t,e,3e3,"visual")}function yu(t,n,i,r,o){if((Mh(n)||Sh(n))&&(i=n,n=r),e){if(isNaN(n)||null==n)throw new Error("Illegal priority");bh(t,(function(t){wh(t.__raw!==i)}))}(r=th.wrapStageHandler(i,o)).__prio=n,r.__raw=i,t.push(r)}function vu(t,e){iu[t]=e}function _u(t){return Wl.extend(t)}function xu(t){return t}function wu(t,e,n,i,r){this._old=t,this._new=e,this._oldKeyGetter=n||xu,this._newKeyGetter=i||xu,this.context=r}function bu(t,e,n,i,r){for(var o=0;o<t.length;o++){var a="_ec_"+r[i](t[o],o),s=e[a];null==s?(n.push(a),e[a]=o):(s.length||(e[a]=s=[s]),s.push(o))}}wi=hu,mu(2e3,lr),du(sl),fu(900,(function(t){var e=K();t.eachSeries((function(t){var n,i=t.get("stack");i&&(i=e.get(i)||e.set(i,[]),(t={stackResultDimension:(n=t.getData()).getCalculationInfo("stackResultDimension"),stackedOverDimension:n.getCalculationInfo("stackedOverDimension"),stackedDimension:n.getCalculationInfo("stackedDimension"),stackedByDimension:n.getCalculationInfo("stackedByDimension"),isStackedByIndex:n.getCalculationInfo("isStackedByIndex"),data:n,seriesModel:t}).stackedDimension)&&(t.isStackedByIndex||t.stackedByDimension)&&(i.length&&n.setCalculationInfo("stackedOnSeries",i[i.length-1].seriesModel),i.push(t))})),e.each(ll)})),vu("default",(function(t,e){x(e=e||{},{text:"loading",textColor:"#000",fontSize:"12px",maskColor:"rgba(255, 255, 255, 0.8)",showSpinner:!0,color:"#c23531",spinnerRadius:10,lineWidth:5,zlevel:0});var n,i=new Fe,r=new Fo({style:{fill:e.maskColor},zlevel:e.zlevel,z:1e4}),o=(i.add(r),e.fontSize+" sans-serif"),a=new Fo({style:{fill:"none",text:e.text,font:o,textPosition:"right",textDistance:10,textFill:e.textColor},zlevel:e.zlevel,z:10001});return i.add(a),e.showSpinner&&((n=new Yo({shape:{startAngle:-Jl/2,endAngle:-Jl/2+.1,r:e.spinnerRadius},style:{stroke:e.color,lineCap:"round",lineWidth:e.lineWidth},zlevel:e.zlevel,z:10001})).animateShape(!0).when(1e3,{endAngle:3*Jl/2}).start("circularInOut"),n.animateShape(!0).when(1e3,{startAngle:3*Jl/2}).delay(300).start("circularInOut"),i.add(n)),i.resize=function(){var i=wn(e.text,o),s=e.showSpinner?e.spinnerRadius:0,l=(i=(t.getWidth()-2*s-(e.showSpinner&&i?10:0)-i)/2-(e.showSpinner?0:i/2),t.getHeight()/2);e.showSpinner&&n.setShape({cx:i,cy:l}),a.setShape({x:i-s,y:l-s,width:2*s,height:2*s}),r.setShape({x:0,y:0,width:t.getWidth(),height:t.getHeight()})},i.resize(),i})),pu({type:"highlight",event:"highlight",update:"highlight"},Q),pu({type:"downplay",event:"downplay",update:"downplay"},Q),cu("light",Ta),cu("dark",ka),wu.prototype={constructor:wu,add:function(t){return this._add=t,this},update:function(t){return this._update=t,this},remove:function(t){return this._remove=t,this},execute:function(){var t=this._old,e=this._new,n={},i=[],r=[];for(bu(t,{},i,"_oldKeyGetter",this),bu(e,n,r,"_newKeyGetter",this),o=0;o<t.length;o++)null!=(s=n[a=i[o]])?((h=s.length)?(1===h&&(n[a]=null),s=s.shift()):n[a]=null,this._update&&this._update(s,o)):this._remove&&this._remove(o);for(var o=0;o<r.length;o++){var a=r[o];if(n.hasOwnProperty(a)){var s=n[a];if(null!=s)if(s.length)for(var l=0,h=s.length;l<h;l++)this._add&&this._add(s[l]);else this._add&&this._add(s)}}}};var Mu=K(["tooltip","label","itemName","itemId","seriesName"]);function Su(t,e){return t.hasOwnProperty(e)||(t[e]=[]),t[e]}function Cu(t){null!=t&&_(this,t),this.otherDims={}}var Tu=z,ku=(lr="undefined",{float:("undefined"==typeof Float64Array?"undefined":l(Float64Array))==lr?Array:Float64Array,int:("undefined"==typeof Int32Array?"undefined":l(Int32Array))==lr?Array:Int32Array,ordinal:Array,number:Array,time:Array}),Iu=("undefined"==typeof Uint32Array?"undefined":l(Uint32Array))==lr?Array:Uint32Array,Du=("undefined"==typeof Int32Array?"undefined":l(Int32Array))==lr?Array:Int32Array,Au=("undefined"==typeof Uint16Array?"undefined":l(Uint16Array))==lr?Array:Uint16Array;function Lu(t){return 65535<t._rawCount?Iu:Au}var Ou=["hasItemOption","_nameList","_idList","_invertedIndicesMap","_rawData","_chunkSize","_chunkCount","_dimValueGetter","_count","_rawCount","_nameDimIdx","_idDimIdx"],Pu=["_extent","_approximateExtent","_rawExtent"];function Eu(t,e){k(Ou.concat(e.__wrappedMethods||[]),(function(n){e.hasOwnProperty(n)&&(t[n]=e[n])})),t.__wrappedMethods=e.__wrappedMethods,k(Pu,(function(n){t[n]=y(e[n])})),t._calculationInfo=_(e._calculationInfo)}function zu(t,n){t=t||["x","y"];for(var i={},r=[],o={},a=0;a<t.length;a++){var s=t[a],l=(E(s)?s=new Cu({name:s}):s instanceof Cu||(s=new Cu(s)),s.name);s.type=s.type||"float",s.coordDim||(s.coordDim=l,s.coordDimIndex=0),s.otherDims=s.otherDims||{},r.push(l),(i[l]=s).index=a,s.createInvertedIndices&&(o[l]=[])}this.dimensions=r,this._dimensionInfos=i,this.hostModel=n,this.dataType,this._indices=null,this._count=0,this._rawCount=0,this._storage={},this._nameList=[],this._idList=[],this._optionModels=[],this._visual={},this._layout={},this._itemVisuals=[],this.hasItemVisual={},this._itemLayouts=[],this._graphicEls=[],this._chunkSize=1e5,this._chunkCount=0,this._rawData,this._rawExtent={},this._extent={},this._approximateExtent={},this._dimensionsSummary=function(t){var n={},i=n.encode={},r=K(),o=[],a=[],s=n.userOutput={dimensionNames:t.dimensions.slice(),encode:{}},l=(k(t.dimensions,(function(n){var l,h,u=t.getDimensionInfo(n),c=u.coordDim;c&&(e&&U(null==Mu.get(c)),l=u.coordDimIndex,Su(i,c)[l]=n,u.isExtraCoord||(r.set(c,1),"ordinal"!==(h=u.type)&&"time"!==h&&(o[0]=n),Su(s.encode,c)[l]=u.index),u.defaultTooltip)&&a.push(n),Mu.each((function(t,e){var n=Su(i,e);null!=(e=u.otherDims[e])&&!1!==e&&(n[e]=u.name)}))})),[]),h={},u=(r.each((function(t,e){var n=i[e];h[e]=n[0],l=l.concat(n)})),n.dataDimsOnCoord=l,n.encodeFirstDimNotExtra=h,i.label);return u&&u.length&&(o=u.slice()),(u=i.tooltip)&&u.length?a=u.slice():a.length||(a=o.slice()),i.defaultedLabel=o,i.defaultedTooltip=a,n}(this),this._invertedIndicesMap=o,this._calculationInfo={},this.userOutput=this._dimensionsSummary.userOutput}function Ru(t,e,n,i,r){var o=ku[e.type],a=i-1,s=e.name,l=t[s][a];if(l&&l.length<n){for(var h=new o(Math.min(r-a*n,n)),u=0;u<l.length;u++)h[u]=l[u];t[s][a]=h}for(var c=i*n;c<r;c+=n)t[s].push(new o(Math.min(r-c,n)))}function Nu(t){var e=t._invertedIndicesMap;k(e,(function(n,i){var r=t._dimensionInfos[i].ordinalMeta;if(r){n=e[i]=new Du(r.categories.length);for(var o=0;o<n.length;o++)n[o]=-1;for(o=0;o<t._count;o++)n[t.get(i,o)]=o}}))}function Bu(t,e,n){var i,r,o;return null!=e&&(i=t._chunkSize,o=Math.floor(n/i),e=t.dimensions[e],o=t._storage[e][o])&&(r=o[n%i],o=t._dimensionInfos[e].ordinalMeta)&&o.categories.length?o.categories[r]:r}function Fu(t){return t}function Vu(t){return t<this._count&&0<=t?this._indices[t]:-1}function Hu(t,e){var n=t._idList[e];return null==(n=null==n?Bu(t,t._idDimIdx,e):n)?"e\0\0"+e:n}function Wu(t){return O(t)?t:[t]}function Gu(t,e){for(var n=0;n<e.length;n++)t._dimensionInfos[e[n]]||console.error("Unkown dimension "+e[n])}function Xu(t,e){for(var n=t.dimensions,i=new zu(I(n,t.getDimensionInfo,t),t.hostModel),r=(Eu(i,t),i._storage={}),o=t._storage,a=0;a<n.length;a++){var s=n[a];o[s]&&(0<=M(e,s)?(r[s]=function(t){for(var e=new Array(t.length),n=0;n<t.length;n++)e[n]=function(t){var e=t.constructor;return e===Array?t.slice():new e(t)}(t[n]);return e}(o[s]),i._rawExtent[s]=[1/0,-1/0],i._extent[s]=null):r[s]=o[s])}return i}function Uu(t){t.seriesIndex=this.seriesIndex,t.dataIndex=this.dataIndex,t.dataType=this.dataType}function qu(t,e,n){if(n||null!=e.get(t)){for(var i=0;null!=e.get(t+i);)i++;t+=i}return e.set(t,!0),t}function Yu(t){this.coordSysName=t,this.coordSysDims=[],this.axisMap=K(),this.categoryAxisMap=K(),this.firstCategoryDimIndex=null}(Ta=zu.prototype).type="list",Ta.hasItemOption=!0,Ta.getDimension=function(t){return"number"!=typeof t&&(isNaN(t)||this._dimensionInfos.hasOwnProperty(t))?t:this.dimensions[t]},Ta.getDimensionInfo=function(t){return this._dimensionInfos[this.getDimension(t)]},Ta.getDimensionsOnCoord=function(){return this._dimensionsSummary.dataDimsOnCoord.slice()},Ta.mapDimension=function(t,e){var n=this._dimensionsSummary;return null==e?n.encodeFirstDimNotExtra[t]:(n=n.encode[t],!0===e?(n||[]).slice():n&&n[e])},Ta.initData=function(t,n,i){var r=bs.isInstance(t)||T(t);if(r&&(t=new hl(t,this.dimensions.length)),e&&!r&&("function"!=typeof t.getItem||"function"!=typeof t.count))throw new Error("Inavlid data provider.");this._rawData=t,this._storage={},this._indices=null,this._nameList=n||[],this._idList=[],this._nameRepeatCount={},i||(this.hasItemOption=!1),this.defaultDimValueGetter=ml[this._rawData.getSource().sourceFormat],this._dimValueGetter=i=i||this.defaultDimValueGetter,this._dimValueGetterArrayRows=ml.arrayRows,this._rawExtent={},this._initDataFromProvider(0,t.count()),t.pure&&(this.hasItemOption=!1)},Ta.getProvider=function(){return this._rawData},Ta.appendData=function(t){e&&U(!this._indices,"appendData can only be called on raw data.");var n=this._rawData,i=this.count();n.appendData(t),t=n.count(),n.persistent||(t+=i),this._initDataFromProvider(i,t)},Ta.appendValues=function(t,e){for(var n=this._chunkSize,i=this._storage,r=this.dimensions,o=r.length,a=this._rawExtent,s=this.count(),l=s+Math.max(t.length,e?e.length:0),h=this._chunkCount,u=0;u<o;u++)a[y=r[u]]||(a[y]=[1/0,-1/0]),i[y]||(i[y]=[]),Ru(i,this._dimensionInfos[y],n,h,l),this._chunkCount=i[y].length;for(var c=new Array(o),d=s;d<l;d++){for(var f=d-s,p=Math.floor(d/n),g=d%n,m=0;m<o;m++){var y=r[m],v=this._dimValueGetterArrayRows(t[f]||c,y,f,m),_=(i[y][p][g]=v,a[y]);v<_[0]&&(_[0]=v),v>_[1]&&(_[1]=v)}e&&(this._nameList[d]=e[f])}this._rawCount=this._count=l,this._extent={},Nu(this)},Ta._initDataFromProvider=function(t,e){if(!(e<=t)){for(var n,i=this._chunkSize,r=this._rawData,o=this._storage,a=this.dimensions,s=a.length,l=this._dimensionInfos,h=this._nameList,u=this._idList,c=this._rawExtent,d=this._nameRepeatCount={},f=this._chunkCount,p=0;p<s;p++){c[S=a[p]]||(c[S]=[1/0,-1/0]);var g=l[S];0===g.otherDims.itemName&&(n=this._nameDimIdx=p),0===g.otherDims.itemId&&(this._idDimIdx=p),o[S]||(o[S]=[]),Ru(o,g,i,f,e),this._chunkCount=o[S].length}for(var m=new Array(s),y=t;y<e;y++){m=r.getItem(y,m);for(var v,_,x,w=Math.floor(y/i),b=y%i,M=0;M<s;M++){var S,C=o[S=a[M]][w],T=this._dimValueGetter(m,S,y,M);C[b]=T,T<(C=c[S])[0]&&(C[0]=T),T>C[1]&&(C[1]=T)}r.pure||(v=h[y],m&&null==v&&(null!=m.name?h[y]=v=m.name:null!=n&&(_=o[x=a[n]][w])&&(v=_[b],_=l[x].ordinalMeta)&&_.categories.length&&(v=_.categories[v])),null==(x=null==m?null:m.id)&&null!=v&&(d[v]=d[v]||0,0<d[x=v]&&(x+="__ec__"+d[v]),d[v]++),null!=x&&(u[y]=x))}!r.persistent&&r.clean&&r.clean(),this._rawCount=this._count=e,this._extent={},Nu(this)}},Ta.count=function(){return this._count},Ta.getIndices=function(){var t=this._indices;if(t){var e=t.constructor,n=this._count;if(e===Array){r=new e(n);for(var i=0;i<n;i++)r[i]=t[i]}else r=new e(t.buffer,0,n)}else{var r=new(e=Lu(this))(this.count());for(i=0;i<r.length;i++)r[i]=i}return r},Ta.get=function(t,e){if(!(0<=e&&e<this._count))return NaN;var n=this._storage;if(!n[t])return NaN;e=this.getRawIndex(e);var i=Math.floor(e/this._chunkSize);return e%=this._chunkSize,n[t][i][e]},Ta.getByRawIndex=function(t,e){var n;return 0<=e&&e<this._rawCount&&(t=this._storage[t])?(n=Math.floor(e/this._chunkSize),e%=this._chunkSize,t[n][e]):NaN},Ta._getFast=function(t,e){var n=Math.floor(e/this._chunkSize);return e%=this._chunkSize,this._storage[t][n][e]},Ta.getValues=function(t,e){var n=[];O(t)||(e=t,t=this.dimensions);for(var i=0,r=t.length;i<r;i++)n.push(this.get(t[i],e));return n},Ta.hasValue=function(t){for(var e=this._dimensionsSummary.dataDimsOnCoord,n=0,i=e.length;n<i;n++)if(isNaN(this.get(e[n],t)))return!1;return!0},Ta.getDataExtent=function(t){t=this.getDimension(t);var e=this._storage[t],n=[1/0,-1/0];if(!e)return n;var i=this.count();if(!this._indices)return this._rawExtent[t].slice();if(e=this._extent[t])return e.slice();for(var r=(e=n)[0],o=e[1],a=0;a<i;a++){var s=this._getFast(t,this.getRawIndex(a));s<r&&(r=s),o<s&&(o=s)}return this._extent[t]=[r,o]},Ta.getApproximateExtent=function(t){return t=this.getDimension(t),this._approximateExtent[t]||this.getDataExtent(t)},Ta.setApproximateExtent=function(t,e){e=this.getDimension(e),this._approximateExtent[e]=t.slice()},Ta.getCalculationInfo=function(t){return this._calculationInfo[t]},Ta.setCalculationInfo=function(t,e){Tu(t)?_(this._calculationInfo,t):this._calculationInfo[t]=e},Ta.getSum=function(t){var e=0;if(this._storage[t])for(var n=0,i=this.count();n<i;n++){var r=this.get(t,n);isNaN(r)||(e+=r)}return e},Ta.getMedian=function(t){var e=[],n=(this.each(t,(function(t,n){isNaN(t)||e.push(t)})),t=[].concat(e).sort((function(t,e){return t-e})),this.count());return 0===n?0:n%2==1?t[(n-1)/2]:(t[n/2]+t[n/2-1])/2},Ta.rawIndexOf=function(t,n){if(t=t&&this._invertedIndicesMap[t],e&&!t)throw new Error("Do not supported yet");return null==(t=t[n])||isNaN(t)?-1:t},Ta.indexOfName=function(t){for(var e=0,n=this.count();e<n;e++)if(this.getName(e)===t)return e;return-1},Ta.indexOfRawIndex=function(t){if(!(t>=this._rawCount||t<0)){if(!this._indices)return t;var e=this._indices,n=e[t];if(null!=n&&n<this._count&&n===t)return t;for(var i=0,r=this._count-1;i<=r;){var o=(i+r)/2|0;if(e[o]<t)i=1+o;else{if(!(e[o]>t))return o;r=o-1}}}return-1},Ta.indicesOfNearest=function(t,e,n){var i=[];if(this._storage[t]){null==n&&(n=1/0);for(var r=1/0,o=-1,a=0,s=0,l=this.count();s<l;s++){var h=e-this.get(t,s),u=Math.abs(h);u<=n&&((u<r||u===r&&0<=h&&o<0)&&(r=u,o=h,a=0),h===o)&&(i[a++]=s)}i.length=a}return i},Ta.getRawIndex=Fu,Ta.getRawDataItem=function(t){if(this._rawData.persistent)return this._rawData.getItem(this.getRawIndex(t));for(var e=[],n=0;n<this.dimensions.length;n++){var i=this.dimensions[n];e.push(this.get(i,t))}return e},Ta.getName=function(t){return t=this.getRawIndex(t),this._nameList[t]||Bu(this,this._nameDimIdx,t)||""},Ta.getId=function(t){return Hu(this,this.getRawIndex(t))},Ta.each=function(t,n,i,r){if(this._count){"function"==typeof t&&(r=i,i=n,n=t,t=[]),i=i||r||this,t=I(Wu(t),this.getDimension,this),e&&Gu(this,t);for(var o=t.length,a=0;a<this.count();a++)switch(o){case 0:n.call(i,a);break;case 1:n.call(i,this.get(t[0],a),a);break;case 2:n.call(i,this.get(t[0],a),this.get(t[1],a),a);break;default:for(var s=0,l=[];s<o;s++)l[s]=this.get(t[s],a);l[s]=a,n.apply(i,l)}}},Ta.filterSelf=function(t,n,i,r){if(this._count){"function"==typeof t&&(r=i,i=n,n=t,t=[]),i=i||r||this,t=I(Wu(t),this.getDimension,this),e&&Gu(this,t);for(var o=this.count(),a=new(Lu(this))(o),s=[],l=t.length,h=0,u=t[0],c=0;c<o;c++){var d=this.getRawIndex(c);if(0===l)p=n.call(i,c);else if(1===l)var f=this._getFast(u,d),p=n.call(i,f,c);else{for(var g=0;g<l;g++)s[g]=this._getFast(u,d);s[g]=c,p=n.apply(i,s)}p&&(a[h++]=d)}return h<o&&(this._indices=a),this._count=h,this._extent={},this.getRawIndex=this._indices?Vu:Fu,this}},Ta.selectRange=function(t){if(this._count){var n,i=[];for(n in t)t.hasOwnProperty(n)&&i.push(n);e&&Gu(this,i);var r=i.length;if(r){var o=this.count(),a=new(Lu(this))(o),s=0,l=i[0],h=t[l][0],u=t[l][1],c=!1;if(!this._indices){var d=0;if(1===r){for(var f=this._storage[i[0]],p=0;p<this._chunkCount;p++)for(var g=f[p],m=Math.min(this._count-p*this._chunkSize,this._chunkSize),y=0;y<m;y++)(h<=(b=g[y])&&b<=u||isNaN(b))&&(a[s++]=d),d++;c=!0}else if(2===r){f=this._storage[l];var v=this._storage[i[1]],_=t[i[1]][0],x=t[i[1]][1];for(p=0;p<this._chunkCount;p++){g=f[p];var w=v[p];for(m=Math.min(this._count-p*this._chunkSize,this._chunkSize),y=0;y<m;y++){var b=g[y],M=w[y];(h<=b&&b<=u||isNaN(b))&&(_<=M&&M<=x||isNaN(M))&&(a[s++]=d),d++}}c=!0}}if(!c)if(1===r)for(y=0;y<o;y++){var S=this.getRawIndex(y);(h<=(b=this._getFast(l,S))&&b<=u||isNaN(b))&&(a[s++]=S)}else for(y=0;y<o;y++){var C=!0;for(S=this.getRawIndex(y),p=0;p<r;p++){var T=i[p];((b=this._getFast(n,S))<t[T][0]||b>t[T][1])&&(C=!1)}C&&(a[s++]=this.getRawIndex(y))}return s<o&&(this._indices=a),this._count=s,this._extent={},this.getRawIndex=this._indices?Vu:Fu,this}}},Ta.mapArray=function(t,e,n,i){"function"==typeof t&&(i=n,n=e,e=t,t=[]);var r=[];return this.each(t,(function(){r.push(e&&e.apply(this,arguments))}),n=n||i||this),r},Ta.map=function(t,n,i,r){i=i||r||this,t=I(Wu(t),this.getDimension,this),e&&Gu(this,t);for(var o=((r=Xu(this,t))._indices=this._indices,r.getRawIndex=r._indices?Vu:Fu,r._storage),a=[],s=this._chunkSize,h=t.length,u=this.count(),c=[],d=r._rawExtent,f=0;f<u;f++){for(var p=0;p<h;p++)c[p]=this.get(t[p],f);c[h]=f;var g=n&&n.apply(i,c);if(null!=g){"object"!=l(g)&&(a[0]=g,g=a);for(var m=this.getRawIndex(f),y=Math.floor(m/s),v=m%s,_=0;_<g.length;_++){var x=t[_],w=g[_],b=d[x];(x=o[x])&&(x[y][v]=w),w<b[0]&&(b[0]=w),w>b[1]&&(b[1]=w)}}}return r},Ta.downSample=function(t,e,n,i){for(var r=Xu(this,[t]),o=r._storage,a=[],s=Math.floor(1/e),l=o[t],h=this.count(),u=this._chunkSize,c=r._rawExtent[t],d=new(Lu(this))(h),f=0,p=0;p<h;p+=s){h-p<s&&(a.length=s=h-p);for(var g=0;g<s;g++){var m=this.getRawIndex(p+g),y=Math.floor(m/u);a[g]=l[y][m%u]}var v=n(a),_=this.getRawIndex(Math.min(p+i(a,v)||0,h-1));(l[Math.floor(_/u)][_%u]=v)<c[0]&&(c[0]=v),v>c[1]&&(c[1]=v),d[f++]=_}return r._count=f,r._indices=d,r.getRawIndex=Vu,r},Ta.getItemModel=function(t){var e=this.hostModel;return new Da(this.getRawDataItem(t),e,e&&e.ecModel)},Ta.diff=function(t){var e=this;return new wu(t?t.getIndices():[],this.getIndices(),(function(e){return Hu(t,e)}),(function(t){return Hu(e,t)}))},Ta.getVisual=function(t){var e=this._visual;return e&&e[t]},Ta.setVisual=function(t,e){if(Tu(t))for(var n in t)t.hasOwnProperty(n)&&this.setVisual(n,t[n]);else this._visual=this._visual||{},this._visual[t]=e},Ta.setLayout=function(t,e){if(Tu(t))for(var n in t)t.hasOwnProperty(n)&&this.setLayout(n,t[n]);else this._layout[t]=e},Ta.getLayout=function(t){return this._layout[t]},Ta.getItemLayout=function(t){return this._itemLayouts[t]},Ta.setItemLayout=function(t,e,n){this._itemLayouts[t]=n?_(this._itemLayouts[t]||{},e):e},Ta.clearItemLayouts=function(){this._itemLayouts.length=0},Ta.getItemVisual=function(t,e,n){return null!=(t=(t=this._itemVisuals[t])&&t[e])||n?t:this.getVisual(e)},Ta.setItemVisual=function(t,e,n){var i=this._itemVisuals[t]||{},r=this.hasItemVisual;if(this._itemVisuals[t]=i,Tu(e))for(var o in e)e.hasOwnProperty(o)&&(i[o]=e[o],r[o]=!0);else i[e]=n,r[e]=!0},Ta.clearAllVisual=function(){this._visual={},this._itemVisuals=[],this.hasItemVisual={}},Ta.setItemGraphicEl=function(t,e){var n=this.hostModel;e&&(e.dataIndex=t,e.dataType=this.dataType,e.seriesIndex=n&&n.seriesIndex,"group"===e.type)&&e.traverse(Uu,e),this._graphicEls[t]=e},Ta.getItemGraphicEl=function(t){return this._graphicEls[t]},Ta.eachItemGraphicEl=function(t,e){k(this._graphicEls,(function(n,i){n&&t&&t.call(e,n,i)}))},Ta.cloneShallow=function(t){var e;return t||(t=new zu(e=I(this.dimensions,this.getDimensionInfo,this),this.hostModel)),t._storage=this._storage,Eu(t,this),this._indices?(e=this._indices.constructor,t._indices=new e(this._indices)):t._indices=null,t.getRawIndex=t._indices?Vu:Fu,t},Ta.wrapMethod=function(t,e){var n=this[t];"function"==typeof n&&(this.__wrappedMethods=this.__wrappedMethods||[],this.__wrappedMethods.push(t),this[t]=function(){var t=n.apply(this,arguments);return e.apply(this,[t].concat(G(arguments)))})},Ta.TRANSFERABLE_METHODS=["cloneShallow","downSample","map"],Ta.CHANGABLE_METHODS=["filterSelf","selectRange"];var ju={cartesian2d:function(t,n,i,r){var o=t.getReferringComponents("xAxis")[0],a=t.getReferringComponents("yAxis")[0];if(e){if(!o)throw new Error('xAxis "'+V(t.get("xAxisIndex"),t.get("xAxisId"),0)+'" not found');if(!a)throw new Error('yAxis "'+V(t.get("xAxisIndex"),t.get("yAxisId"),0)+'" not found')}n.coordSysDims=["x","y"],i.set("x",o),i.set("y",a),Zu(o)&&(r.set("x",o),n.firstCategoryDimIndex=0),Zu(a)&&(r.set("y",a),n.firstCategoryDimIndex,n.firstCategoryDimIndex=1)},singleAxis:function(t,n,i,r){if(t=t.getReferringComponents("singleAxis")[0],e&&!t)throw new Error("singleAxis should be specified.");n.coordSysDims=["single"],i.set("single",t),Zu(t)&&(r.set("single",t),n.firstCategoryDimIndex=0)},polar:function(t,n,i,r){var o=(t=t.getReferringComponents("polar")[0]).findAxisModel("radiusAxis");if(t=t.findAxisModel("angleAxis"),e){if(!t)throw new Error("angleAxis option not found");if(!o)throw new Error("radiusAxis option not found")}n.coordSysDims=["radius","angle"],i.set("radius",o),i.set("angle",t),Zu(o)&&(r.set("radius",o),n.firstCategoryDimIndex=0),Zu(t)&&(r.set("angle",t),null==n.firstCategoryDimIndex)&&(n.firstCategoryDimIndex=1)},geo:function(t,e,n,i){e.coordSysDims=["lng","lat"]},parallel:function(t,e,n,i){var r=t.ecModel,o=(t=r.getComponent("parallel",t.get("parallelIndex")),e.coordSysDims=t.dimensions.slice());k(t.parallelAxisIndex,(function(t,a){t=r.getComponent("parallelAxis",t);var s=o[a];n.set(s,t),Zu(t)&&null==e.firstCategoryDimIndex&&(i.set(s,t),e.firstCategoryDimIndex=a)}))}};function Zu(t){return"category"===t.get("type")}function $u(t,e){return!!e&&e===t.getCalculationInfo("stackedDimension")}El.extend({type:"series.line",dependencies:["grid","polar"],getInitialData:function(t,n){if(e&&("polar"!==(t=t.coordinateSystem)&&"cartesian2d"!==t))throw new Error("Line not support coordinateSystem besides cartesian and polar");return function(t,e,n){n=n||{},bs.isInstance(t)||(t=bs.seriesDataToSource(t));var i,r,o,a,s,l,h,u,c,d,f,p,g=e.get("coordinateSystem"),m=(g=Hs.get(g),function(t){var e=t.get("coordinateSystem"),n=new Yu(e);if(e=ju[e])return e(t,n,n.axisMap,n.categoryAxisMap),n}(e)),v=(v=(v=m?I(m.coordSysDims,(function(t){var e={name:t};return(t=m.axisMap.get(t))&&(t=t.get("type"),e.type="category"===(t=t)?"ordinal":"time"===t?"time":"float"),e})):v)||g&&(g.getDimensionsInfo?g.getDimensionsInfo():g.dimensions.slice())||["x","y"],g=t,function(t,e,n){bs.isInstance(e)||(e=bs.seriesDataToSource(e)),n=n||{},t=(t||[]).slice();for(var i,r,o,a,s=(n.dimsDef||[]).slice(),l=K(),h=K(),u=[],c=(i=e,r=t,o=n.dimCount,a=Math.max(i.dimensionsDetectCount||1,r.length,s.length,o||0),k(r,(function(t){(t=t.dimsDef)&&(a=Math.max(a,t.length))})),a),d=0;d<c;d++){var f=s[d]=_({},z(s[d])?s[d]:{name:s[d]}),p=f.name,g=u[d]=new Cu;null!=p&&null==l.get(p)&&(g.name=g.displayName=p,l.set(p,d)),null!=f.type&&(g.type=f.type),null!=f.displayName&&(g.displayName=f.displayName)}var m=n.encodeDef,v=((m=K(m=!m&&n.encodeDefaulter?n.encodeDefaulter(e,c):m)).each((function(t,e){var n;1===(t=Bi(t).slice()).length&&!E(t[0])&&t[0]<0?m.set(e,!1):(n=m.set(e,[]),k(t,(function(t,i){null!=(t=E(t)?l.get(t):t)&&t<c&&(n[i]=t,w(u[t],e,i))})))})),0);function w(t,e,n){null!=Mu.get(e)?t.otherDims[e]=n:(t.coordDim=e,t.coordDimIndex=n,h.set(e,!0))}k(t,(function(t,e){E(t)?(r=t,t={}):(r=t.name,o=t.ordinalMeta,t.ordinalMeta=null,(t=y(t)).ordinalMeta=o,n=t.dimsDef,i=t.otherDims,t.name=t.coordDim=t.coordDimIndex=t.dimsDef=t.otherDims=null);var n,i,r,o,a=m.get(r);if(!1!==a){if(!(a=Bi(a)).length)for(var s=0;s<(n&&n.length||1);s++){for(;v<u.length&&null!=u[v].coordDim;)v++;v<u.length&&a.push(v++)}k(a,(function(e,o){w(x(e=u[e],t),r,o),null==e.name&&n&&(z(o=n[o])||(o={name:o}),e.name=e.displayName=o.name,e.defaultTooltip=o.defaultTooltip),i&&x(e.otherDims,i)}))}}));for(var b=n.generateCoord,M=null!=(S=n.generateCoordCount),S=b?S||1:0,C=b||"value",T=0;T<c;T++)null==(g=u[T]=u[T]||new Cu).coordDim&&(g.coordDim=qu(C,h,M),g.coordDimIndex=0,(!b||S<=0)&&(g.isExtraCoord=!0),S--),null==g.name&&(g.name=qu(g.coordDim,l)),null!=g.type||Os(e,T,g.name)!==Ms&&(!g.isExtraCoord||null==g.otherDims.itemName&&null==g.otherDims.seriesName)||(g.type="ordinal");return u}((n=(n={coordDimensions:v,generateCoord:n.generateCoord,encodeDefaulter:n.useEncodeDefaulter?L(As,v,e):null})||{}).coordDimensions||[],g,{dimsDef:n.dimensionsDefine||g.dimensionsDefine,encodeDef:n.encodeDefine||g.encodeDefine,dimCount:n.dimensionsCount,encodeDefaulter:n.encodeDefaulter,generateCoord:n.generateCoord,generateCoordCount:n.generateCoordCount})),w=(m&&k(v,(function(t,e){var n=t.coordDim;(n=m.categoryAxisMap.get(n))&&(null==i&&(i=e),t.ordinalMeta=n.getOrdinalMeta()),null!=t.otherDims.itemName&&(r=!0)})),r||null==i||(v[i].otherDims.itemName=0),g=e,o=v,d=(w=w||{}).byIndex,f=w.stackedCoordDimension,p=!(!g||!g.get("stack")),k(o,(function(t,e){E(t)&&(o[e]=t={name:t}),p&&!t.isExtraCoord&&(d||a||!t.ordinalMeta||(a=t),s||"ordinal"===t.type||"time"===t.type||f&&f!==t.coordDim||(s=t))})),!s||d||a||(d=!0),s&&(l="__\0ecstackresult",h="__\0ecstackedover",a&&(a.createInvertedIndices=!0),u=s.coordDim,w=s.type,c=0,k(o,(function(t){t.coordDim===u&&c++})),o.push({name:l,coordDim:u,coordDimIndex:c,type:w,isExtraCoord:!0,isCalculationCoord:!0}),c++,o.push({name:h,coordDim:h,coordDimIndex:c,type:w,isExtraCoord:!0,isCalculationCoord:!0})),n={stackedDimension:s&&s.name,stackedByDimension:a&&a.name,isStackedByIndex:d,stackedOverDimension:h,stackResultDimension:l},(g=new zu(v,e)).setCalculationInfo(n),null!=i&&function(t){if(t.sourceFormat===ms)return null!=(t=function(t){for(var e=0;e<t.length&&null==t[e];)e++;return t[e]}(t.data||[]))&&!O(Hi(t))}(t)?function(t,e,n,r){return r===i?n:this.defaultDimValueGetter(t,e,n,r)}:null);return g.hasItemOption=!1,g.initData(t,null,w),g}(this.getSource(),this,{useEncodeDefaulter:!0})},defaultOption:{zlevel:0,z:2,coordinateSystem:"cartesian2d",legendHoverLink:!0,hoverAnimation:!0,clip:!0,label:{position:"top"},lineStyle:{width:2,type:"solid"},step:!1,smooth:!1,smoothMonotone:null,symbol:"emptyCircle",symbolSize:4,symbolRotate:null,showSymbol:!0,showAllSymbol:"auto",connectNulls:!1,sampling:"none",animationEasing:"linear",progressive:0,hoverLayerThreshold:1/0}}),ka=ta({type:"triangle",shape:{cx:0,cy:0,width:0,height:0},buildPath:function(t,e){var n=e.cx,i=e.cy,r=e.width/2;e=e.height/2,t.moveTo(n,i-e),t.lineTo(n+r,i+e),t.lineTo(n-r,i+e),t.closePath()}}),lr=ta({type:"diamond",shape:{cx:0,cy:0,width:0,height:0},buildPath:function(t,e){var n=e.cx,i=e.cy,r=e.width/2;e=e.height/2,t.moveTo(n,i-e),t.lineTo(n+r,i),t.lineTo(n,i+e),t.lineTo(n-r,i),t.closePath()}}),Ta=ta({type:"pin",shape:{x:0,y:0,width:0,height:0},buildPath:function(t,e){var n=e.x,i=e.y,r=e.width/5*3,o=(e=Math.max(r,e.height),(r/=2)*r/(e-r)),a=(e=i-e+r+o,Math.asin(o/r)),s=Math.cos(a)*r,l=Math.sin(a),h=Math.cos(a),u=.6*r,c=.7*r;t.moveTo(n-s,e+o),t.arc(n,e,r,Math.PI-a,2*Math.PI+a),t.bezierCurveTo(n+s-l*u,e+o+h*u,n,i-c,n,i),t.bezierCurveTo(n,i-c,n-s+l*u,e+o+h*u,n-s,e+o),t.closePath()}});var Ku=ta({type:"arrow",shape:{x:0,y:0,width:0,height:0},buildPath:function(t,e){var n=e.height,i=e.width,r=e.x;e=e.y,i=i/3*2,t.moveTo(r,e),t.lineTo(r+i,e+n),t.lineTo(r,e+n/4*3),t.lineTo(r-i,e+n),t.lineTo(r,e),t.closePath()}}),Qu={line:function(t,e,n,i,r){r.x1=t,r.y1=e+i/2,r.x2=t+n,r.y2=e+i/2},rect:function(t,e,n,i,r){r.x=t,r.y=e,r.width=n,r.height=i},roundRect:function(t,e,n,i,r){r.x=t,r.y=e,r.width=n,r.height=i,r.r=Math.min(n,i)/4},square:function(t,e,n,i,r){n=Math.min(n,i),r.x=t,r.y=e,r.width=n,r.height=n},circle:function(t,e,n,i,r){r.cx=t+n/2,r.cy=e+i/2,r.r=Math.min(n,i)/2},diamond:function(t,e,n,i,r){r.cx=t+n/2,r.cy=e+i/2,r.width=n,r.height=i},pin:function(t,e,n,i,r){r.x=t+n/2,r.y=e+i/2,r.width=n,r.height=i},arrow:function(t,e,n,i,r){r.x=t+n/2,r.y=e+i/2,r.width=n,r.height=i},triangle:function(t,e,n,i,r){r.cx=t+n/2,r.cy=e+i/2,r.width=n,r.height=i}},Ju={},tc=(k({line:Ho,rect:Fo,roundRect:Fo,square:Fo,circle:Ao,diamond:lr,pin:Ta,arrow:Ku,triangle:ka},(function(t,e){Ju[e]=new t})),ta({type:"symbol",shape:{symbolType:"",x:0,y:0,width:0,height:0},calculateTextPosition:function(t,e,n){t=Cn(t,e,n);var i=this.shape;return i&&"pin"===i.symbolType&&"inside"===e.textPosition&&(t.y=n.y+.4*n.height),t},buildPath:function(t,e,n){var i,r=e.symbolType;"none"!==r&&(i=(i=Ju[r])||Ju[r="rect"],Qu[r](e.x,e.y,e.width,e.height,i.shape),i.buildPath(t,i.shape,n))}}));function ec(t,e){var n,i;"image"!==this.type&&(n=this.style,(i=this.shape)&&"line"===i.symbolType?n.stroke=t:this.__isEmptyBrush?(n.stroke=t,n.fill=e||"#fff"):(n.fill&&(n.fill=t),n.stroke&&(n.stroke=t)),this.dirty(!1))}function nc(t,e,n,i,r,o,a){var s,l,h,u,c=0===t.indexOf("empty");return(s=0===(t=c?t.substr(5,1).toLowerCase()+t.substr(6):t).indexOf("image://")?(s=t.slice(8),l=new Be(e,n,i,r),h=a?"center":"cover",u=new ri({style:{image:s,x:l.x,y:l.y,width:l.width,height:l.height},onload:function(t){"center"===h&&(t={width:t.width,height:t.height},u.setStyle(ea(l,t)))}})):0===t.indexOf("path://")?function(t,e,n,i){return t=new po(function(t,e){var n=function(t){if(!t)return new Nr;for(var e,n=0,i=0,r=n,o=i,a=new Nr,s=Nr.CMD,l=t.match(ko),h=0;h<l.length;h++){for(var u,c=l[h],d=c.charAt(0),f=c.match(Io)||[],p=f.length,g=0;g<p;g++)f[g]=parseFloat(f[g]);for(var m=0;m<p;){var y,v,_,x,w,b=n,M=i;switch(d){case"l":n+=f[m++],i+=f[m++],u=s.L,a.addData(u,n,i);break;case"L":n=f[m++],i=f[m++],u=s.L,a.addData(u,n,i);break;case"m":n+=f[m++],i+=f[m++],u=s.M,a.addData(u,n,i),r=n,o=i,d="l";break;case"M":n=f[m++],i=f[m++],u=s.M,a.addData(u,n,i),r=n,o=i,d="L";break;case"h":n+=f[m++],u=s.L,a.addData(u,n,i);break;case"H":n=f[m++],u=s.L,a.addData(u,n,i);break;case"v":i+=f[m++],u=s.L,a.addData(u,n,i);break;case"V":i=f[m++],u=s.L,a.addData(u,n,i);break;case"C":u=s.C,a.addData(u,f[m++],f[m++],f[m++],f[m++],f[m++],f[m++]),n=f[m-2],i=f[m-1];break;case"c":u=s.C,a.addData(u,f[m++]+n,f[m++]+i,f[m++]+n,f[m++]+i,f[m++]+n,f[m++]+i),n+=f[m-2],i+=f[m-1];break;case"S":var S=n,C=i,T=a.len(),k=a.data;e===s.C&&(S+=n-k[T-4],C+=i-k[T-3]),u=s.C,b=f[m++],M=f[m++],n=f[m++],i=f[m++],a.addData(u,S,C,b,M,n,i);break;case"s":S=n,C=i,T=a.len(),k=a.data,e===s.C&&(S+=n-k[T-4],C+=i-k[T-3]),u=s.C,b=n+f[m++],M=i+f[m++],n+=f[m++],i+=f[m++],a.addData(u,S,C,b,M,n,i);break;case"Q":b=f[m++],M=f[m++],n=f[m++],i=f[m++],u=s.Q,a.addData(u,b,M,n,i);break;case"q":b=f[m++]+n,M=f[m++]+i,n+=f[m++],i+=f[m++],u=s.Q,a.addData(u,b,M,n,i);break;case"T":S=n,C=i,T=a.len(),k=a.data,e===s.Q&&(S+=n-k[T-4],C+=i-k[T-3]),n=f[m++],i=f[m++],u=s.Q,a.addData(u,S,C,n,i);break;case"t":S=n,C=i,T=a.len(),k=a.data,e===s.Q&&(S+=n-k[T-4],C+=i-k[T-3]),n+=f[m++],i+=f[m++],u=s.Q,a.addData(u,S,C,n,i);break;case"A":y=f[m++],v=f[m++],_=f[m++],x=f[m++],w=f[m++],To(b=n,M=i,n=f[m++],i=f[m++],x,w,y,v,_,u=s.A,a);break;case"a":y=f[m++],v=f[m++],_=f[m++],x=f[m++],w=f[m++],To(b=n,M=i,n+=f[m++],i+=f[m++],x,w,y,v,_,u=s.A,a)}}"z"!==d&&"Z"!==d||(u=s.Z,a.addData(u),n=r,i=o),e=u}return a.toStatic(),a}(t);return(e=e||{}).buildPath=function(t){var e;t.setData?(t.setData(n.data),(e=t.getContext())&&t.rebuildPath(e)):n.rebuildPath(e=t)},e.applyTransform=function(t){for(var e,i,r,o,a=t,s=n.data,l=go.M,h=go.C,u=go.L,c=go.R,d=go.A,f=go.Q,p=0,g=0;p<s.length;){switch(e=s[p++],g=p,i=0,e){case l:case u:i=1;break;case h:i=3;break;case f:i=2;break;case d:var m=a[4],y=a[5],v=yo(a[0]*a[0]+a[1]*a[1]),_=yo(a[2]*a[2]+a[3]*a[3]),x=vo(-a[1]/_,a[0]/v);s[p]*=v,s[p++]+=m,s[p]*=_,s[p++]+=y,s[p++]*=v,s[p++]*=_,s[p++]+=x,s[p++]+=x,g=p+=2;break;case c:o[0]=s[p++],o[1]=s[p++],lt(o,o,a),s[g++]=o[0],s[g++]=o[1],o[0]+=s[p++],o[1]+=s[p++],lt(o,o,a),s[g++]=o[0],s[g++]=o[1]}for(r=0;r<i;r++)(o=mo[r])[0]=s[p++],o[1]=s[p++],lt(o,o,a),s[g++]=o[0],s[g++]=o[1]}this.dirty(!0)},e}(t,e)),n&&("center"===i&&(n=ea(n,t.getBoundingRect())),e=n,(i=t).applyTransform)&&(e=i.getBoundingRect().calculateTransform(e),i.applyTransform(e)),t}(t.slice(7),{},new Be(e,n,i,r),a?"center":"cover"):new tc({shape:{symbolType:t,x:e,y:n,width:i,height:r}})).__isEmptyBrush=c,s.setColor=ec,s.setColor(o),s}function ic(t,e,n){Fe.call(this),this.updateData(t,e,n)}Ao=ic.prototype;var rc=ic.getSymbolSize=function(t,e){return(t=t.getItemVisual(e,"symbolSize"))instanceof Array?t.slice():[+t,+t]};function oc(t){return[t[0]/2,t[1]/2]}function ac(t,e){this.parent.drift(t,e)}Ao._createSymbol=function(t,e,n,i,r){this.removeAll(),(e=nc(t,-1,-1,2,2,e.getItemVisual(n,"color"),r)).attr({z2:100,culling:!0,scale:oc(i)}),e.drift=ac,this._symbolType=t,this.add(e)},Ao.stopSymbolAnimation=function(t){this.childAt(0).stopAnimation(t)},Ao.getSymbolPath=function(){return this.childAt(0)},Ao.getScale=function(){return this.childAt(0).scale},Ao.highlight=function(){this.childAt(0).trigger("emphasis")},Ao.downplay=function(){this.childAt(0).trigger("normal")},Ao.setZ=function(t,e){var n=this.childAt(0);n.zlevel=t,n.z=e},Ao.setDraggable=function(t){var e=this.childAt(0);e.draggable=t,e.cursor=t?"move":e.cursor},Ao.updateData=function(t,e,n){this.silent=!1;var i,r,o=t.getItemVisual(e,"symbol")||"circle",a=t.hostModel,s=rc(t,e),l=o!==this._symbolType;l?(r=t.getItemVisual(e,"symbolKeepAspect"),this._createSymbol(o,t,e,s,r)):((i=this.childAt(0)).silent=!1,wa(i,{scale:oc(s)},a,e)),this._updateCommon(t,e,s,n),l&&(i=this.childAt(0),o=n&&n.fadeIn,r={scale:i.scale.slice()},o&&(r.style={opacity:i.style.opacity}),i.scale=[0,0],o&&(i.style.opacity=0),ba(i,r,a,e)),this._seriesModel=a};var sc=["itemStyle"],lc=["emphasis","itemStyle"],hc=["label"],uc=["emphasis","label"];function cc(t,e){var n,i;this.incremental||this.useHoverLayer||("emphasis"===e?(n=(i=this.__symbolOriginalScale)[1]/i[0],i={scale:[Math.max(1.1*i[0],i[0]+3),Math.max(1.1*i[1],i[1]+3*n)]},this.animateTo(i,400,"elasticOut")):"normal"===e&&this.animateTo({scale:this.__symbolOriginalScale},400,"elasticOut"))}function dc(t){this.group=new Fe,this._symbolCtor=t||ic}function fc(t,e,n,i){return e&&!isNaN(e[0])&&!isNaN(e[1])&&(!i.isIgnore||!i.isIgnore(n))&&(!i.clipShape||i.clipShape.contain(e[0],e[1]))&&"none"!==t.getItemVisual(n,"symbol")}function pc(t){return(t=null==t||z(t)?t:{isIgnore:t})||{}}function gc(t){return{itemStyle:(t=t.hostModel).getModel("itemStyle").getItemStyle(["color"]),hoverItemStyle:t.getModel("emphasis.itemStyle").getItemStyle(),symbolRotate:t.get("symbolRotate"),symbolOffset:t.get("symbolOffset"),hoverAnimation:t.get("hoverAnimation"),labelModel:t.getModel("label"),hoverLabelModel:t.getModel("emphasis.label"),cursorStyle:t.get("cursor")}}function mc(t,e,n){var i,r=t.getBaseAxis(),o=t.getOtherAxis(r),a=(n=function(t,e){var n=0;return t=t.scale.getExtent(),"start"===e?n=t[0]:"end"===e?n=t[1]:0<t[0]?n=t[0]:t[1]<0&&(n=t[1]),n}(o,n),r=r.dim,o=o.dim,e.mapDimension(o)),s=e.mapDimension(r),l="x"===o||"radius"===o?1:0,h=(t=I(t.dimensions,(function(t){return e.mapDimension(t)})),e.getCalculationInfo("stackResultDimension"));return(i|=$u(e,t[0]))&&(t[0]=h),(i|=$u(e,t[1]))&&(t[1]=h),{dataDimsForPoint:t,valueStart:n,valueAxisDim:o,baseAxisDim:r,stacked:!!i,valueDim:a,baseDim:s,baseDataOffset:l,stackedOverDimension:e.getCalculationInfo("stackedOverDimension")}}function yc(t,e,n,i){var r=NaN,o=(t.stacked&&(r=n.get(n.getCalculationInfo("stackedOverDimension"),i)),isNaN(r)&&(r=t.valueStart),t.baseDataOffset),a=[];return a[o]=n.get(t.baseDim,i),a[1-o]=r,e.dataToPoint(a)}Ao._updateCommon=function(t,e,n,i){var r,o,a=this.childAt(0),s=t.hostModel,l=t.getItemVisual(e,"color"),h=("image"!==a.type?a.useStyle({strokeNoScale:!0}):a.setStyle({opacity:1,shadowBlur:null,shadowOffsetX:null,shadowOffsetY:null,shadowColor:null}),i&&i.itemStyle),u=i&&i.hoverItemStyle,c=i&&i.symbolOffset,d=i&&i.labelModel,f=i&&i.hoverLabelModel,p=i&&i.hoverAnimation,g=i&&i.cursorStyle,m=(!i||t.hasItemOption?(h=(m=i&&i.itemModel?i.itemModel:t.getItemModel(e)).getModel(sc).getItemStyle(["color"]),u=m.getModel(lc).getItemStyle(),c=m.getShallow("symbolOffset"),d=m.getModel(hc),f=m.getModel(uc),p=m.getShallow("hoverAnimation"),g=m.getShallow("cursor")):u=_({},u),a.style),y=t.getItemVisual(e,"symbolRotate"),v=(a.attr("rotation",(y||0)*Math.PI/180||0),c&&a.attr("position",[za(c[0],n[0]),za(c[1],n[1])]),g&&a.attr("cursor",g),a.setColor(l,i&&i.symbolInnerColor),a.setStyle(h),null!=(y=t.getItemVisual(e,"opacity"))&&(m.opacity=y),c=t.getItemVisual(e,"liftZ"),g=a.__z2Origin,null!=c?null==g&&(a.__z2Origin=a.z2,a.z2+=c):null!=g&&(a.z2=g,a.__z2Origin=null),i&&i.useNameLabel);h=m,y=u,c=d,g=f,m=(i=(i={labelFetcher:s,labelDataIndex:e,defaultText:function(e,n){return v?t.getName(e):function(t,e){var n=t.mapDimension("defaultedLabel",!0),i=n.length;if(1===i)return _l(t,e,n[0]);if(i){for(var r=[],o=0;o<n.length;o++){var a=_l(t,e,n[o]);r.push(a)}return r.join(" ")}}(t,e)},isRectText:!0,autoColor:l})||$o).labelFetcher,d=i.labelDataIndex,f=i.labelDimIndex,e=i.labelProp,l=c.getShallow("show"),o=g.getShallow("show"),(l||o)&&null==(r=m?m.getFormattedLabel(d,"normal",null,f,e):r)&&(r=P(i.defaultText)?i.defaultText(d,i):i.defaultText),l=l?r:null,o=o?H(m?m.getFormattedLabel(d,"emphasis",null,f,e):null,r):null,null==l&&null==o||(ga(h,c,void 0,i),ga(y,g,void 0,i,!0)),h.text=l,y.text=o,a.__symbolOriginalScale=oc(n),a.hoverStyle=u,a.highDownOnUpdate=p&&s.isAnimationEnabled()?cc:null,function(t,e){var n,i=t,r=!0;r=!1===r,i.__highDownSilentOnTouch=i.highDownSilentOnTouch,i.__highDownOnUpdate=i.highDownOnUpdate,r&&!i.__highDownDispatcher||(i[n=r?"off":"on"]("mouseover",ua)[n]("mouseout",ca),i[n]("emphasis",da)[n]("normal",fa),i.__highByOuter=i.__highByOuter||0,i.__highDownDispatcher=!r),la(t,ha,void 0)}(a)},Ao.fadeOut=function(t,e){var n=this.childAt(0);this.silent=n.silent=!0,e&&e.keepLabel||(n.style.text=null),wa(n,{style:{opacity:0},scale:[0,0]},this._seriesModel,this.dataIndex,t)},S(ic,Fe),(lr=dc.prototype).updateData=function(t,e){e=pc(e);var n=this.group,i=t.hostModel,r=this._data,o=this._symbolCtor,a=gc(t);r||n.removeAll(),t.diff(r).add((function(i){var r,s=t.getItemLayout(i);fc(t,s,i,e)&&((r=new o(t,i,a)).attr("position",s),t.setItemGraphicEl(i,r),n.add(r))})).update((function(s,l){l=r.getItemGraphicEl(l);var h=t.getItemLayout(s);fc(t,h,s,e)?(l?(l.updateData(t,s,a),wa(l,{position:h},i)):(l=new o(t,s)).attr("position",h),n.add(l),t.setItemGraphicEl(s,l)):n.remove(l)})).remove((function(t){var e=r.getItemGraphicEl(t);e&&e.fadeOut((function(){n.remove(e)}))})).execute(),this._data=t},lr.isPersistent=function(){return!0},lr.updateLayout=function(){var t=this._data;t&&t.eachItemGraphicEl((function(e,n){n=t.getItemLayout(n),e.attr("position",n)}))},lr.incrementalPrepareUpdate=function(t){this._seriesScope=gc(t),this._data=null,this.group.removeAll()},lr.incrementalUpdate=function(t,e,n){function i(t){t.isGroup||(t.incremental=t.useHoverLayer=!0)}n=pc(n);for(var r=t.start;r<t.end;r++){var o,a=e.getItemLayout(r);fc(e,a,r,n)&&((o=new this._symbolCtor(e,r,this._seriesScope)).traverse(i),o.attr("position",a),this.group.add(o),e.setItemGraphicEl(r,o))}},lr.remove=function(t){var e=this.group,n=this._data;n&&t?n.eachItemGraphicEl((function(t){t.fadeOut((function(){e.remove(t)}))})):e.removeAll()};var vc=ht,_c=ut,xc=function(t,e,n,i){return t[0]=e[0]+n[0]*i,t[1]=e[1]+n[1]*i,t},wc=function(t,e){return t[0]=e[0],t[1]=e[1],t},bc=[],Mc=[],Sc=[];function Cc(t){return isNaN(t[0])||isNaN(t[1])}function Tc(t,e,n,i,r,o,a,s,l,h){return("none"!==h&&h?kc:Ic).apply(this,arguments)}function kc(t,e,n,i,r,o,a,s,l,h,u){for(var c=0,d=n,f=0;f<i;f++){var p,g,m,y=e[d];if(r<=d||d<0)break;if(Cc(y)){if(u){d+=o;continue}break}d===n?t[0<o?"moveTo":"lineTo"](y[0],y[1]):0<l?(p=e[c],m=(y[g="y"===h?1:0]-p[g])*l,wc(Mc,p),Mc[g]=p[g]+m,wc(Sc,y),Sc[g]=y[g]-m,t.bezierCurveTo(Mc[0],Mc[1],Sc[0],Sc[1],y[0],y[1])):t.lineTo(y[0],y[1]),c=d,d+=o}return f}function Ic(t,e,n,i,r,o,a,s,l,h,u){for(var c=0,d=n,f=0;f<i;f++){var p=e[d];if(r<=d||d<0)break;if(Cc(p)){if(u){d+=o;continue}break}if(d===n)t[0<o?"moveTo":"lineTo"](p[0],p[1]),wc(Mc,p);else if(0<l){var g=d+o,m=e[g];if(u)for(;m&&Cc(e[g]);)m=e[g+=o];var y,v,_=.5,x=e[c];!(m=e[g])||Cc(m)?wc(Sc,p):(Cc(m)&&!u&&(m=p),it(bc,m,x),v="x"===h||"y"===h?(v="x"===h?0:1,y=Math.abs(p[v]-x[v]),Math.abs(p[v]-m[v])):(y=at(p,x),at(p,m)),xc(Sc,p,bc,-l*(1-(_=v/(v+y))))),vc(Mc,Mc,s),_c(Mc,Mc,a),vc(Sc,Sc,s),_c(Sc,Sc,a),t.bezierCurveTo(Mc[0],Mc[1],Sc[0],Sc[1],p[0],p[1]),xc(Mc,p,bc,l*_)}else t.lineTo(p[0],p[1]);c=d,d+=o}return f}function Dc(t,e){var n=[1/0,1/0],i=[-1/0,-1/0];if(e)for(var r=0;r<t.length;r++){var o=t[r];o[0]<n[0]&&(n[0]=o[0]),o[1]<n[1]&&(n[1]=o[1]),o[0]>i[0]&&(i[0]=o[0]),o[1]>i[1]&&(i[1]=o[1])}return{min:e?n:i,max:e?i:n}}var Ac=po.extend({type:"ec-polyline",shape:{points:[],smooth:0,smoothConstraint:!0,smoothMonotone:null,connectNulls:!1},style:{fill:null,stroke:"#000"},brush:Oo(po.prototype.brush),buildPath:function(t,e){var n=e.points,i=0,r=n.length,o=Dc(n,e.smoothConstraint);if(e.connectNulls){for(;0<r&&Cc(n[r-1]);r--);for(;i<r&&Cc(n[i]);i++);}for(;i<r;)i+=Tc(t,n,i,r,r,1,o.min,o.max,e.smooth,e.smoothMonotone,e.connectNulls)+1}}),Lc=po.extend({type:"ec-polygon",shape:{points:[],stackedOnPoints:[],smooth:0,stackedOnSmooth:0,smoothConstraint:!0,smoothMonotone:null,connectNulls:!1},brush:Oo(po.prototype.brush),buildPath:function(t,e){var n=e.points,i=e.stackedOnPoints,r=0,o=n.length,a=e.smoothMonotone,s=Dc(n,e.smoothConstraint),l=Dc(i,e.smoothConstraint);if(e.connectNulls){for(;0<o&&Cc(n[o-1]);o--);for(;r<o&&Cc(n[r]);r++);}for(;r<o;){var h=Tc(t,n,r,o,o,1,s.min,s.max,e.smooth,a,e.connectNulls);Tc(t,i,r+h-1,h,o,-1,l.min,l.max,e.stackedOnSmooth,a,e.connectNulls),r+=h+1,t.closePath()}}});function Oc(t,e){if(t.length===e.length){for(var n=0;n<t.length;n++){var i=t[n],r=e[n];if(i[0]!==r[0]||i[1]!==r[1])return}return 1}}function Pc(t,e){var n=[],i=[],r=[],o=[];return Pr(t,n,i),Pr(e,r,o),Math.max(Math.abs(n[0]-r[0]),Math.abs(n[1]-r[1]),Math.abs(i[0]-o[0]),Math.abs(i[1]-o[1]))}function Ec(t){return"number"==typeof t?t:t?.5:0}function zc(t,e,n){for(var i="x"===(e=e.getBaseAxis()).dim||"radius"===e.dim?0:1,r=[],o=0;o<t.length-1;o++){var a=t[o+1],s=t[o],l=(r.push(s),[]);switch(n){case"end":l[i]=a[i],l[1-i]=s[1-i],r.push(l);break;case"middle":var h=(s[i]+a[i])/2,u=[];l[i]=u[i]=h,l[1-i]=s[1-i],u[1-i]=a[1-i],r.push(l),r.push(u);break;default:l[i]=s[i],l[1-i]=a[1-i],r.push(l)}}return t[o]&&r.push(t[o]),r}function Rc(t,e,n){var i,r,o,a,s,l,h,u,c;return"cartesian2d"===t.type?(i=t.getBaseAxis().isHorizontal(),o=e,a=n,s=(r=t).getArea(),r=r.getBaseAxis().isHorizontal(),l=s.x,h=s.y,u=s.width,s=s.height,l-=(c=a.get("lineStyle.width")||2)/2,h-=c/2,u+=c,s+=c,l=Math.floor(l),u=Math.round(u),c=new Fo({shape:{x:l,y:h,width:u,height:s}}),o&&(c.shape[r?"width":"height"]=0,ba(c,{shape:{width:u,height:s}},a)),l=c,n.get("clip",!0)||(h=l.shape,o=Math.max(h.width,h.height),i?(h.y-=o,h.height+=2*o):(h.x-=o,h.width+=2*o)),l):(r=e,u=n,a=(s=t).getArea(),s=new Po({shape:{cx:Ra(s.cx,1),cy:Ra(s.cy,1),r0:Ra(a.r0,1),r:Ra(a.r,1),startAngle:a.startAngle,endAngle:a.endAngle,clockwise:a.clockwise}}),r&&(s.shape.endAngle=a.startAngle,ba(s,{shape:{endAngle:a.endAngle}},u)),s)}function Nc(t,e){return Math.round(t.length/2)}ql.extend({type:"line",init:function(){var t=new Fe,e=new dc;this.group.add(e.group),this._symbolDraw=e,this._lineGroup=t},render:function(t,n,i){var r,o=t.coordinateSystem,a=this.group,s=t.getData(),l=t.getModel("lineStyle"),h=t.getModel("areaStyle"),u=s.mapArray(s.getItemLayout),c="polar"===o.type,d=this._coordSys,f=this._symbolDraw,p=this._polyline,g=this._polygon,m=this._lineGroup,y=t.get("animation"),v=!h.isEmpty(),_=h.get("origin"),w=function(t,e,n){if(!n.valueDim)return[];for(var i=[],r=0,o=e.count();r<o;r++)i.push(yc(n,t,e,r));return i}(o,s,mc(o,s,_)),b=t.get("showSymbol"),M=b&&!c&&function(t,e,n){var i,r,o="auto"===(t=t.get("showAllSymbol"));if((!t||o)&&((t=n.getAxesByScale("ordinal")[0])&&(!o||!function(t,e){for(var n=t.getExtent(),i=Math.abs(n[1]-n[0])/t.scale.count(),r=(isNaN(i)&&(i=0),e.count()),o=Math.max(1,Math.round(r/5)),a=0;a<r;a+=o)if(1.5*ic.getSymbolSize(e,a)[t.isHorizontal()?1:0]>i)return;return 1}(t,e))))return i=e.mapDimension(t.dim),r={},k(t.getViewLabels(),(function(t){r[t.tickValue]=1})),function(t){return!r.hasOwnProperty(e.get(i,t))}}(t,s,o),S=this._data;S&&S.eachItemGraphicEl((function(t,e){t.__temp&&(a.remove(t),S.setItemGraphicEl(e,null))})),b||f.remove(),a.add(m),c=!c&&t.get("step"),o&&o.getArea&&t.get("clip",!0)&&(null!=(r=o.getArea()).width?(r.x-=.1,r.y-=.1,r.width+=.2,r.height+=.2):r.r0&&(r.r0-=.5,r.r1+=.5)),this._clipShapeForSymbol=r,p&&d.type===o.type&&c===this._step?(v&&!g?g=this._newPolygon(u,w,o,y):g&&!v&&(m.remove(g),g=this._polygon=null),m.setClipPath(Rc(o,!1,t)),b&&f.updateData(s,{isIgnore:M,clipShape:r}),s.eachItemGraphicEl((function(t){t.stopAnimation(!0)})),Oc(this._stackedOnPoints,w)&&Oc(this._points,u)||(y?this._updateAnimation(s,w,o,i,c,_):(c&&(u=zc(u,o,c),w=zc(w,o,c)),p.setShape({points:u}),g&&g.setShape({points:u,stackedOnPoints:w})))):(b&&f.updateData(s,{isIgnore:M,clipShape:r}),c&&(u=zc(u,o,c),w=zc(w,o,c)),p=this._newPolyline(u,o,y),v&&(g=this._newPolygon(u,w,o,y)),m.setClipPath(Rc(o,!0,t))),d=function(t,n){var i=t.getVisual("visualMeta");if(i&&i.length&&t.count())if("cartesian2d"!==n.type)e&&console.warn("Visual map on line style is only supported on cartesian2d.");else{for(var r,o=i.length-1;0<=o;o--){var a,s=i[o].dimension;if(s=t.dimensions[s],"x"===(a=(s=t.getDimensionInfo(s))&&s.coordDim)||"y"===a){r=i[o];break}}if(r){var l=n.getAxis(a),h=(n=I(r.stops,(function(t){return{coord:l.toGlobalCoord(l.dataToCoord(t.value)),color:t.color}}))).length,u=r.outerColors.slice(),c=(h&&n[0].coord>n[h-1].coord&&(n.reverse(),u.reverse()),n[0].coord-10),d=n[h-1].coord+10,f=d-c;return f<.001?"transparent":(k(n,(function(t){t.offset=(t.coord-c)/f})),n.push({offset:h?n[h-1].offset:.5,color:u[1]||"transparent"}),n.unshift({offset:h?n[0].offset:.5,color:u[0]||"transparent"}),(h=new Uo(0,0,0,0,n,!0))[a]=c,h[a+"2"]=d,h)}e&&console.warn("Visual map on line style only support x or y dimension.")}}(s,o)||s.getVisual("color"),p.useStyle(x(l.getLineStyle(),{fill:"none",stroke:d,lineJoin:"bevel"})),t.get("smooth"),i=Ec(t.get("smooth")),p.setShape({smooth:i,smoothMonotone:t.get("smoothMonotone"),connectNulls:t.get("connectNulls")}),g&&(b=s.getCalculationInfo("stackedOnSeries"),f=0,g.useStyle(x(h.getAreaStyle(),{fill:d,opacity:.7,lineJoin:"bevel"})),b&&(f=Ec(b.get("smooth"))),g.setShape({smooth:i,stackedOnSmooth:f,smoothMonotone:t.get("smoothMonotone"),connectNulls:t.get("connectNulls")})),this._data=s,this._coordSys=o,this._stackedOnPoints=w,this._points=u,this._step=c,this._valueOrigin=_},dispose:function(){},highlight:function(t,e,n,i){var r=t.getData(),o=Ui(r,i);if(!(o instanceof Array)&&null!=o&&0<=o){var a=r.getItemGraphicEl(o);if(!a){var s=r.getItemLayout(o);if(!s)return;if(this._clipShapeForSymbol&&!this._clipShapeForSymbol.contain(s[0],s[1]))return;(a=new ic(r,o)).position=s,a.setZ(t.get("zlevel"),t.get("z")),a.ignore=isNaN(s[0])||isNaN(s[1]),a.__temp=!0,r.setItemGraphicEl(o,a),a.stopSymbolAnimation(!0),this.group.add(a)}a.highlight()}else ql.prototype.highlight.call(this,t,e,n,i)},downplay:function(t,e,n,i){var r,o=t.getData(),a=Ui(o,i);null!=a&&0<=a?(r=o.getItemGraphicEl(a))&&(r.__temp?(o.setItemGraphicEl(a,null),this.group.remove(r)):r.downplay()):ql.prototype.downplay.call(this,t,e,n,i)},_newPolyline:function(t){var e=this._polyline;return e&&this._lineGroup.remove(e),e=new Ac({shape:{points:t},silent:!0,z2:10}),this._lineGroup.add(e),this._polyline=e},_newPolygon:function(t,e){var n=this._polygon;return n&&this._lineGroup.remove(n),n=new Lc({shape:{points:t,stackedOnPoints:e},silent:!0}),this._lineGroup.add(n),this._polygon=n},_updateAnimation:function(t,e,n,i,r,o){var a=this._polyline,s=this._polygon,l=t.hostModel,h=(e=function(t,e,n,i,r,o,a,s){l=[],e.diff(t).add((function(t){l.push({cmd:"+",idx:t})})).update((function(t,e){l.push({cmd:"=",idx:e,idx1:t})})).remove((function(t){l.push({cmd:"-",idx:t})})).execute();for(var l,h=l,u=[],c=[],d=[],f=[],p=[],g=[],m=[],y=mc(r,e,a),v=mc(o,t,s),_=0;_<h.length;_++){var x=h[_],w=!0;switch(x.cmd){case"=":var b=t.getItemLayout(x.idx),M=e.getItemLayout(x.idx1);(isNaN(b[0])||isNaN(b[1]))&&(b=M.slice()),u.push(b),c.push(M),d.push(n[x.idx]),f.push(i[x.idx1]),m.push(e.getRawIndex(x.idx1));break;case"+":var S=x.idx;u.push(r.dataToPoint([e.get(y.dataDimsForPoint[0],S),e.get(y.dataDimsForPoint[1],S)])),c.push(e.getItemLayout(S).slice()),d.push(yc(y,r,e,S)),f.push(i[S]),m.push(e.getRawIndex(S));break;case"-":S=x.idx,(b=t.getRawIndex(S))!==S?(u.push(t.getItemLayout(S)),c.push(o.dataToPoint([t.get(v.dataDimsForPoint[0],S),t.get(v.dataDimsForPoint[1],S)])),d.push(n[S]),f.push(yc(v,o,t,S)),m.push(b)):w=!1}w&&(p.push(x),g.push(g.length))}g.sort((function(t,e){return m[t]-m[e]}));var C=[],T=[],k=[],I=[],D=[];for(_=0;_<g.length;_++)S=g[_],C[_]=u[S],T[_]=c[S],k[_]=d[S],I[_]=f[S],D[_]=p[S];return{current:C,next:T,stackedOnCurrent:k,stackedOnNext:I,status:D}}(this._data,t,this._stackedOnPoints,e,this._coordSys,n,this._valueOrigin,o),o=e.current,e.stackedOnCurrent),u=e.next,c=e.stackedOnNext;if(r&&(o=zc(e.current,n,r),h=zc(e.stackedOnCurrent,n,r),u=zc(e.next,n,r),c=zc(e.stackedOnNext,n,r)),3e3<Pc(o,u)||s&&3e3<Pc(h,c))a.setShape({points:u}),s&&s.setShape({points:u,stackedOnPoints:c});else{a.shape.__points=e.current,a.shape.points=o,wa(a,{shape:{points:u}},l),s&&(s.setShape({points:o,stackedOnPoints:h}),wa(s,{shape:{points:u,stackedOnPoints:c}},l));for(var d,f=[],p=e.status,g=0;g<p.length;g++)"="===p[g].cmd&&(d=t.getItemGraphicEl(p[g].idx1))&&f.push({el:d,ptIdx:g});a.animators&&a.animators.length&&a.animators[0].during((function(){for(var t=0;t<f.length;t++)f[t].el.attr("position",a.shape.__points[f[t].ptIdx])}))}},remove:function(t){var e=this.group,n=this._data;this._lineGroup.removeAll(),this._symbolDraw.remove(!0),n&&n.eachItemGraphicEl((function(t,i){t.__temp&&(e.remove(t),n.setItemGraphicEl(i,null))})),this._polyline=this._polygon=this._coordSys=this._points=this._stackedOnPoints=this._data=null}});var Bc={average:function(t){for(var e=0,n=0,i=0;i<t.length;i++)isNaN(t[i])||(e+=t[i],n++);return 0===n?NaN:e/n},sum:function(t){for(var e=0,n=0;n<t.length;n++)e+=t[n]||0;return e},max:function(t){for(var e=-1/0,n=0;n<t.length;n++)t[n]>e&&(e=t[n]);return isFinite(e)?e:NaN},min:function(t){for(var e=1/0,n=0;n<t.length;n++)t[n]<e&&(e=t[n]);return isFinite(e)?e:NaN},nearest:function(t){return t[0]}};function Fc(t){this._setting=t||{},this._extent=[1/0,-1/0],this._interval=0,this.init&&this.init.apply(this,arguments)}function Vc(t){this.categories=t.categories||[],this._needCollect=t.needCollect,this._deduplication=t.deduplication,this._map}function Hc(t){return t._map||(t._map=K(t.categories))}function Wc(t){return z(t)&&null!=t.value?t.value:t+""}Fc.prototype.parse=function(t){return t},Fc.prototype.getSetting=function(t){return this._setting[t]},Fc.prototype.contain=function(t){var e=this._extent;return t>=e[0]&&t<=e[1]},Fc.prototype.normalize=function(t){var e=this._extent;return e[1]===e[0]?.5:(t-e[0])/(e[1]-e[0])},Fc.prototype.scale=function(t){var e=this._extent;return t*(e[1]-e[0])+e[0]},Fc.prototype.unionExtent=function(t){var e=this._extent;t[0]<e[0]&&(e[0]=t[0]),t[1]>e[1]&&(e[1]=t[1])},Fc.prototype.unionExtentFromData=function(t,e){this.unionExtent(t.getApproximateExtent(e))},Fc.prototype.getExtent=function(){return this._extent.slice()},Fc.prototype.setExtent=function(t,e){var n=this._extent;isNaN(t)||(n[0]=t),isNaN(e)||(n[1]=e)},Fc.prototype.isBlank=function(){return this._isBlank},Fc.prototype.setBlank=function(t){this._isBlank=t},Fc.prototype.getLabel=null,Ji(Fc),rr(Fc,{registerWhenExtend:!0}),Vc.createByAxisModel=function(t){var e=(t=t.option).data;return new Vc({categories:e=e&&I(e,Wc),needCollect:!e,deduplication:!1!==t.dedplication})},(Ta=Vc.prototype).getOrdinal=function(t){return Hc(this).get(t)},Ta.parseAndCollect=function(t){var e,n,i=this._needCollect;return"string"==typeof t||i?(i&&!this._deduplication?(n=this.categories.length,this.categories[n]=t):null==(n=(e=Hc(this)).get(t))&&(i?(n=this.categories.length,this.categories[n]=t,e.set(t,n)):n=NaN),n):t};var Gc=Fc.prototype,Xc=Fc.extend({type:"ordinal",init:function(t,e){t&&!O(t)||(t=new Vc({categories:t})),this._ordinalMeta=t,this._extent=e||[0,t.categories.length-1]},parse:function(t){return"string"==typeof t?this._ordinalMeta.getOrdinal(t):Math.round(t)},contain:function(t){return t=this.parse(t),Gc.contain.call(this,t)&&null!=this._ordinalMeta.categories[t]},normalize:function(t){return Gc.normalize.call(this,this.parse(t))},scale:function(t){return Math.round(Gc.scale.call(this,t))},getTicks:function(){for(var t=[],e=this._extent,n=e[0];n<=e[1];)t.push(n),n++;return t},getLabel:function(t){if(!this.isBlank())return this._ordinalMeta.categories[t]},count:function(){return this._extent[1]-this._extent[0]+1},unionExtentFromData:function(t,e){this.unionExtent(t.getApproximateExtent(e))},getOrdinalMeta:function(){return this._ordinalMeta},niceTicks:Q,niceExtent:Q}),Uc=(Xc.create=function(){return new Xc},Ra);function qc(t){return Na(t)+2}function Yc(t,e,n){t[e]=Math.max(Math.min(t[e],n[1]),n[0])}function jc(t,e){isFinite(t[0])||(t[0]=e[0]),isFinite(t[1])||(t[1]=e[1]),Yc(t,0,e),Yc(t,1,e),t[0]>t[1]&&(t[0]=t[1])}var Zc=Ra,$c=Fc.extend({type:"interval",_interval:0,_intervalPrecision:2,setExtent:function(t,e){var n=this._extent;isNaN(t)||(n[0]=parseFloat(t)),isNaN(e)||(n[1]=parseFloat(e))},unionExtent:function(t){var e=this._extent;t[0]<e[0]&&(e[0]=t[0]),t[1]>e[1]&&(e[1]=t[1]),$c.prototype.setExtent.call(this,e[0],e[1])},getInterval:function(){return this._interval},setInterval:function(t){this._interval=t,this._niceExtent=this._extent.slice(),this._intervalPrecision=qc(t)},getTicks:function(t){var e=this._interval,n=this._extent,i=this._niceExtent,r=this._intervalPrecision,o=[];if(e){n[0]<i[0]&&o.push(t?Zc(i[0]-e,r):n[0]);for(var a=i[0];a<=i[1]&&(o.push(a),(a=Zc(a+e,r))!==o[o.length-1]);)if(1e4<o.length)return[];var s=o.length?o[o.length-1]:i[1];n[1]>s&&o.push(t?Zc(s+e,r):n[1])}return o},getMinorTicks:function(t){for(var e=this.getTicks(!0),n=[],i=this.getExtent(),r=1;r<e.length;r++){for(var o=e[r],a=e[r-1],s=0,l=[],h=(o-a)/t;s<t-1;){var u=Ra(a+(s+1)*h);u>i[0]&&u<i[1]&&l.push(u),s++}n.push(l)}return n},getLabel:function(t,e){return null==t?"":(null==(e=e&&e.precision)?e=Na(t)||0:"auto"===e&&(e=this._intervalPrecision),Xa(t=Zc(t,e,!0)))},niceTicks:function(t,e,n){t=t||5;var i,r=this._extent,o=r[1]-r[0];isFinite(o)&&(o<0&&r.reverse(),o=t,t=e,e=n,n={},i=(r=r)[1]-r[0],i=n.interval=Ga(i/o,!0),null!=t&&i<t&&(i=n.interval=t),null!=e&&e<i&&(i=n.interval=e),o=n.intervalPrecision=qc(i),jc(n.niceTickExtent=[Uc(Math.ceil(r[0]/i)*i,o),Uc(Math.floor(r[1]/i)*i,o)],r),t=n,this._intervalPrecision=t.intervalPrecision,this._interval=t.interval,this._niceExtent=t.niceTickExtent)},niceExtent:function(t){var e=this._extent,n=(e[0]===e[1]&&(0!==e[0]?(n=e[0],t.fixMax||(e[1]+=n/2),e[0]-=n/2):e[1]=1),e[1]-e[0]);isFinite(n)||(e[0]=0,e[1]=1),this.niceTicks(t.splitNumber,t.minInterval,t.maxInterval),n=this._interval,t.fixMin||(e[0]=Zc(Math.floor(e[0]/n)*n)),t.fixMax||(e[1]=Zc(Math.ceil(e[1]/n)*n))}}),Kc=($c.create=function(){return new $c},"__ec_stack_");function Qc(t){return t.get("stack")||Kc+t.seriesIndex}function Jc(t){return t.dim+t.index}Gl();var td=$c.prototype,ed=Math.ceil,nd=Math.floor,id=(Ku=36e5,864e5),rd=$c.extend({type:"time",getLabel:function(t){var e=this._stepLvl;return t=new Date(t),Ja(e[0],t,this.getSetting("useUTC"))},niceExtent:function(t){var e=this._extent,n=(e[0]===e[1]&&(e[0]-=id,e[1]+=id),e[1]===-1/0&&e[0]===1/0&&(n=new Date,e[1]=+new Date(n.getFullYear(),n.getMonth(),n.getDate()),e[0]=e[1]-id),this.niceTicks(t.splitNumber,t.minInterval,t.maxInterval),this._interval);t.fixMin||(e[0]=Ra(nd(e[0]/n)*n)),t.fixMax||(e[1]=Ra(ed(e[1]/n)*n))},niceTicks:function(t,e,n){var i=this._extent,r=i[1]-i[0],o=r/(t=t||10);null!=e&&o<e&&(o=e),e=od.length,n=function(t,e,n,i){for(;n<i;){var r=n+i>>>1;t[r][1]<e?n=1+r:i=r}return n}(od,o=null!=n&&n<o?n:o,0,e),n=(o=od[Math.min(n,e-1)])[1],"year"===o[0]&&(n*=Ga(r/n/t,!0)),e=this.getSetting("useUTC")?0:60*new Date(+i[0]||+i[1]).getTimezoneOffset()*1e3,jc(r=[Math.round(ed((i[0]-e)/n)*n+e),Math.round(nd((i[1]-e)/n)*n+e)],i),this._stepLvl=o,this._interval=n,this._niceExtent=r},parse:function(t){return+Ha(t)}}),od=(k(["contain","normalize"],(function(t){rd.prototype[t]=function(e){return td[t].call(this,this.parse(e))}})),[["hh:mm:ss",1e3],["hh:mm:ss",5e3],["hh:mm:ss",1e4],["hh:mm:ss",15e3],["hh:mm:ss",3e4],["hh:mm\nMM-dd",6e4],["hh:mm\nMM-dd",3e5],["hh:mm\nMM-dd",6e5],["hh:mm\nMM-dd",9e5],["hh:mm\nMM-dd",18e5],["hh:mm\nMM-dd",Ku],["hh:mm\nMM-dd",72e5],["hh:mm\nMM-dd",6*Ku],["hh:mm\nMM-dd",432e5],["MM-dd\nyyyy",id],["MM-dd\nyyyy",2*id],["MM-dd\nyyyy",3*id],["MM-dd\nyyyy",4*id],["MM-dd\nyyyy",5*id],["MM-dd\nyyyy",6*id],["week",7*id],["MM-dd\nyyyy",864e6],["week",14*id],["week",21*id],["month",31*id],["week",42*id],["month",62*id],["week",70*id],["quarter",95*id],["month",31*id*4],["month",13392e6],["half-year",16416e6],["month",31*id*8],["month",26784e6],["year",380*id]]),ad=(rd.create=function(t){return new rd({useUTC:t.ecModel.get("useUTC")})},Fc.prototype),sd=$c.prototype,ld=Na,hd=Ra,ud=Math.floor,cd=Math.ceil,dd=Math.pow,fd=Math.log,pd=Fc.extend({type:"log",base:10,$constructor:function(){Fc.apply(this,arguments),this._originalScale=new $c},getTicks:function(t){var e=this._originalScale,n=this._extent,i=e.getExtent();return I(sd.getTicks.call(this,t),(function(t){var r=Ra(dd(this.base,t));return r=t===n[0]&&e.__fixMin?gd(r,i[0]):r,t===n[1]&&e.__fixMax?gd(r,i[1]):r}),this)},getMinorTicks:sd.getMinorTicks,getLabel:sd.getLabel,scale:function(t){return t=ad.scale.call(this,t),dd(this.base,t)},setExtent:function(t,e){var n=this.base;t=fd(t)/fd(n),e=fd(e)/fd(n),sd.setExtent.call(this,t,e)},getExtent:function(){var t=this.base,e=ad.getExtent.call(this),n=(e[0]=dd(t,e[0]),e[1]=dd(t,e[1]),(t=this._originalScale).getExtent());return t.__fixMin&&(e[0]=gd(e[0],n[0])),t.__fixMax&&(e[1]=gd(e[1],n[1])),e},unionExtent:function(t){this._originalScale.unionExtent(t);var e=this.base;t[0]=fd(t[0])/fd(e),t[1]=fd(t[1])/fd(e),ad.unionExtent.call(this,t)},unionExtentFromData:function(t,e){this.unionExtent(t.getApproximateExtent(e))},niceTicks:function(t){t=t||10;var e=this._extent,n=e[1]-e[0];if(!(n==1/0||n<=0)){var i=Math.pow(10,Wa(n));for(t/n*i<=.5&&(i*=10);!isNaN(i)&&Math.abs(i)<1&&0<Math.abs(i);)i*=10;t=[Ra(cd(e[0]/i)*i),Ra(ud(e[1]/i)*i)],this._interval=i,this._niceExtent=t}},niceExtent:function(t){sd.niceExtent.call(this,t);var e=this._originalScale;e.__fixMin=t.fixMin,e.__fixMax=t.fixMax}});function gd(t,e){return hd(t,ld(e))}function md(t,n){var i,r,o,a,s,l,h=t.type,u=n.getMin(),c=n.getMax(),d=t.getExtent(),f=("ordinal"===h?g=n.getCategories().length:("boolean"==typeof(r=O(r=n.get("boundaryGap"))?r:[r||0,r||0])[0]&&(e&&console.warn('Boolean type for boundaryGap is only allowed for ordinal axis. Please use string in percentage instead, e.g., "20%". Currently, boundaryGap is set to be 0.'),r=[0,0]),r[0]=za(r[0],1),r[1]=za(r[1],1),s=d[1]-d[0]||Math.abs(d[0])),"dataMin"===u?u=d[0]:"function"==typeof u&&(u=u({min:d[0],max:d[1]})),"dataMax"===c?c=d[1]:"function"==typeof c&&(c=c({min:d[0],max:d[1]})),null!=u),p=null!=c,g=(null==u&&(u="ordinal"===h?g?0:NaN:d[0]-r[0]*s),null==c&&(c="ordinal"===h?g?g-1:NaN:d[1]+r[1]*s),null!=u&&isFinite(u)||(u=NaN),null!=c&&isFinite(c)||(c=NaN),t.setBlank(F(u)||F(c)||"ordinal"===h&&!t.getOrdinalMeta().categories.length),n.getNeedCrossZero()&&(u=0<u&&0<c&&!f?0:u)<0&&c<0&&!p&&(c=0),n.ecModel);return g&&"time"===h&&(d="bar",l=[],g.eachSeriesByType(d,(function(t){(function(t){return t.coordinateSystem&&"cartesian2d"===t.coordinateSystem.type})(t)&&!function(t){return t.pipelineContext&&t.pipelineContext.large}(t)&&l.push(t)})),k(r=l,(function(t){i|=t.getBaseAxis()===n.axis})),i)&&(s=function(t){var e,n,i=function(t){var e,n={},i=(k(t,(function(t){var e=t.coordinateSystem.getBaseAxis();if("time"===e.type||"value"===e.type)for(var i=t.getData(),r=e.dim+"_"+e.index,o=i.mapDimension(e.dim),a=0,s=i.count();a<s;++a){var l=i.get(o,a);n[r]?n[r].push(l):n[r]=[l]}})),[]);for(e in n)if(n.hasOwnProperty(e)){var r=n[e];if(r){r.sort((function(t,e){return t-e}));for(var o=null,a=1;a<r.length;++a){var s=r[a]-r[a-1];0<s&&(o=null===o?s:Math.min(o,s))}i[e]=o}}return i}(t),r=[];return k(t,(function(t){var e,n=t.coordinateSystem.getBaseAxis(),o=n.getExtent(),a=(e="category"===n.type?n.getBandWidth():"value"===n.type||"time"===n.type?(e=n.dim+"_"+n.index,e=i[e],a=Math.abs(o[1]-o[0]),s=n.scale.getExtent(),s=Math.abs(s[1]-s[0]),e?a/s*e:a):(s=t.getData(),Math.abs(o[1]-o[0])/s.count()),za(t.get("barWidth"),e)),s=(o=za(t.get("barMaxWidth"),e),za(t.get("barMinWidth")||1,e)),l=t.get("barGap"),h=t.get("barCategoryGap");r.push({bandWidth:e,barWidth:a,barMaxWidth:o,barMinWidth:s,barGap:l,barCategoryGap:h,axisKey:Jc(n),stackId:Qc(t)})})),e={},k(r,(function(t,n){var i=t.axisKey,r=t.bandWidth,o=(r=e[i]||{bandWidth:r,remainedWidth:r,autoWidthCount:0,categoryGap:"20%",gap:"30%",stacks:{}}).stacks,a=(e[i]=r,o[i=t.stackId]||r.autoWidthCount++,o[i]=o[i]||{width:0,maxWidth:0},t.barWidth);a&&!o[i].width&&(o[i].width=a,a=Math.min(r.remainedWidth,a),r.remainedWidth-=a),(a=t.barMaxWidth)&&(o[i].maxWidth=a),(a=t.barMinWidth)&&(o[i].minWidth=a),null!=(o=t.barGap)&&(r.gap=o),null!=(i=t.barCategoryGap)&&(r.categoryGap=i)})),n={},k(e,(function(t,e){n[e]={};var i,r=t.stacks,o=t.bandWidth,a=za(t.categoryGap,o),s=za(t.gap,1),l=t.remainedWidth,h=t.autoWidthCount,u=(l-a)/(h+(h-1)*s),c=(u=Math.max(u,0),k(r,(function(t){var e,n=t.maxWidth,i=t.minWidth;t.width?(e=t.width,n&&(e=Math.min(e,n)),i&&(e=Math.max(e,i)),t.width=e,l-=e+s*e,h--):(e=u,n&&n<e&&(e=Math.min(n,l)),(e=i&&e<i?i:e)!==u&&(t.width=e,l-=e+s*e,h--))})),u=(l-a)/(h+(h-1)*s),u=Math.max(u,0),0),d=(k(r,(function(t,e){t.width||(t.width=u),c+=(i=t).width*(1+s)})),i&&(c-=i.width*s),-c/2);k(r,(function(t,i){n[e][i]=n[e][i]||{bandWidth:o,offset:d,width:t.width},d+=t.width*(1+s)}))})),n}(r),t=u,h=c,d=s,s=(s=(r=n).axis.getExtent())[1]-s[0],void 0!==(d=function(t,e,n){if(t&&e)return t=t[Jc(e)]}(d,r.axis))&&(o=1/0,k(d,(function(t){o=Math.min(t.offset,o)})),a=-1/0,k(d,(function(t){a=Math.max(t.offset+t.width,a)})),o=Math.abs(o),h+=(a=Math.abs(a))/(r=o+a)*(s=(d=h-t)/(1-(o+a)/s)-d),t-=o/r*s),u=(d={min:t,max:h}).min,c=d.max),{extent:[u,c],fixMin:f,fixMax:p}}function yd(t,e){var n=md(t,e),i=n.extent,r=e.get("splitNumber"),o=("log"===t.type&&(t.base=e.get("logBase")),t.type);t.setExtent(i[0],i[1]),t.niceExtent({splitNumber:r,fixMin:n.fixMin,fixMax:n.fixMax,minInterval:"interval"===o||"time"===o?e.get("minInterval"):null,maxInterval:"interval"===o||"time"===o?e.get("maxInterval"):null}),null!=(i=e.get("interval"))&&t.setInterval&&t.setInterval(i)}function vd(t){var e,n=t.getLabelModel().get("formatter"),i="category"===t.type?t.scale.getExtent()[0]:null;return"string"==typeof n?(e=n,n=function(n){return n=t.scale.getLabel(n),e.replace("{value}",null!=n?n:"")}):"function"==typeof n?function(e,r){return null!=i&&(r=e-i),n((e=e,"category"===(o=t).type?o.scale.getLabel(e):e),r);var o}:function(e){return t.scale.getLabel(e)}}function _d(t){return null==(t=t.get("interval"))?"auto":t}function xd(t){return"category"===t.type&&0===_d(t.getLabelModel())}function wd(t){return this._axes[t]}function bd(t){this._axes={},this._dimList=[],this.name=t||""}function Md(t){bd.call(this,t)}k(["contain","normalize"],(function(t){pd.prototype[t]=function(e){return e=fd(e)/fd(this.base),ad[t].call(this,e)}})),pd.create=function(){return new pd},bd.prototype={constructor:bd,type:"cartesian",getAxis:function(t){return this._axes[t]},getAxes:function(){return I(this._dimList,wd,this)},getAxesByScale:function(t){return t=t.toLowerCase(),D(this.getAxes(),(function(e){return e.scale.type===t}))},addAxis:function(t){var e=t.dim;this._axes[e]=t,this._dimList.push(e)},dataToCoord:function(t){return this._dataCoordConvert(t,"dataToCoord")},coordToData:function(t){return this._dataCoordConvert(t,"coordToData")},_dataCoordConvert:function(t,e){for(var n=this._dimList,i=t instanceof Array?[]:{},r=0;r<n.length;r++){var o=n[r],a=this._axes[o];i[o]=a[e](t[o])}return i}},Md.prototype={constructor:Md,type:"cartesian2d",dimensions:["x","y"],getBaseAxis:function(){return this.getAxesByScale("ordinal")[0]||this.getAxesByScale("time")[0]||this.getAxis("x")},containPoint:function(t){var e=this.getAxis("x"),n=this.getAxis("y");return e.contain(e.toLocalCoord(t[0]))&&n.contain(n.toLocalCoord(t[1]))},containData:function(t){return this.getAxis("x").containData(t[0])&&this.getAxis("y").containData(t[1])},dataToPoint:function(t,e,n){var i=this.getAxis("x"),r=this.getAxis("y");return(n=n||[])[0]=i.toGlobalCoord(i.dataToCoord(t[0])),n[1]=r.toGlobalCoord(r.dataToCoord(t[1])),n},clampData:function(t,e){var n=this.getAxis("x").scale,i=this.getAxis("y").scale,r=n.getExtent(),o=i.getExtent();return n=n.parse(t[0]),i=i.parse(t[1]),(e=e||[])[0]=Math.min(Math.max(Math.min(r[0],r[1]),n),Math.max(r[0],r[1])),e[1]=Math.min(Math.max(Math.min(o[0],o[1]),i),Math.max(o[0],o[1])),e},pointToData:function(t,e){var n=this.getAxis("x"),i=this.getAxis("y");return(e=e||[])[0]=n.coordToData(n.toLocalCoord(t[0])),e[1]=i.coordToData(i.toLocalCoord(t[1])),e},getOtherAxis:function(t){return this.getAxis("x"===t.dim?"y":"x")},getArea:function(){var t=this.getAxis("x").getGlobalExtent(),e=this.getAxis("y").getGlobalExtent(),n=Math.min(t[0],t[1]),i=Math.min(e[0],e[1]);return new Be(n,i,Math.max(t[0],t[1])-n,Math.max(e[0],e[1])-i)}},S(Md,bd);var Sd=qi();function Cd(t,e){var n,i=Td(t,"labels"),r=kd(i,e=_d(e));return r||Id(i,e,{labels:P(e)?Ad(t,e):Dd(t,n="auto"===e?null!=(i=Sd(r=t).autoInterval)?i:Sd(r).autoInterval=r.calculateCategoryInterval():e),labelCategoryInterval:n})}function Td(t,e){return Sd(t)[e]||(Sd(t)[e]=[])}function kd(t,e){for(var n=0;n<t.length;n++)if(t[n].key===e)return t[n].value}function Id(t,e,n){return t.push({key:e,value:n}),n}function Dd(t,e,n){for(var i=vd(t),r=t.scale,o=r.getExtent(),a=t.getLabelModel(),s=[],l=Math.max((e||0)+1,1),h=(e=o[0],r.count()),u=(0!==e&&1<l&&2<h/l&&(e=Math.round(Math.ceil(e/l)*l)),h=xd(t),t=a.get("showMinLabel")||h,a=a.get("showMaxLabel")||h,t&&e!==o[0]&&c(o[0]),e);u<=o[1];u+=l)c(u);function c(t){s.push(n?t:{formattedLabel:i(t),rawLabel:r.getLabel(t),tickValue:t})}return a&&u-l!==o[1]&&c(o[1]),s}function Ad(t,e,n){var i=t.scale,r=vd(t),o=[];return k(i.getTicks(),(function(t){var a=i.getLabel(t);e(t,a)&&o.push(n?t:{formattedLabel:r(t),rawLabel:a,tickValue:t})})),o}function Ld(t,e,n){this.dim=t,this.scale=e,this._extent=n||[0,0],this.inverse=!1,this.onBand=!1}var Od=[0,1];function Pd(t,e){e=(t[1]-t[0])/e/2,t[0]+=e,t[1]-=e}function Ed(t,e,n,i,r){Ld.call(this,t,e,n),this.type=i||"value",this.position=r||"bottom"}Ld.prototype={constructor:Ld,contain:function(t){var e=this._extent,n=Math.min(e[0],e[1]);return e=Math.max(e[0],e[1]),n<=t&&t<=e},containData:function(t){return this.scale.contain(t)},getExtent:function(){return this._extent.slice()},getPixelPrecision:function(t){return t=t||this.scale.getExtent(),e=this._extent,n=Math.log,i=Math.LN10,t=Math.floor(n(t[1]-t[0])/i),n=Math.round(n(Math.abs(e[1]-e[0]))/i),e=Math.min(Math.max(-t+n,0),20),isFinite(e)?e:20;var e,n,i},setExtent:function(t,e){var n=this._extent;n[0]=t,n[1]=e},dataToCoord:function(t,e){var n=this._extent,i=this.scale;return t=i.normalize(t),this.onBand&&"ordinal"===i.type&&Pd(n=n.slice(),i.count()),Ea(t,Od,n,e)},coordToData:function(t,e){var n=this._extent,i=this.scale;return this.onBand&&"ordinal"===i.type&&Pd(n=n.slice(),i.count()),i=Ea(t,n,Od,e),this.scale.scale(i)},pointToData:function(t,e){},getTicksCoords:function(t){var e,n,i,r,o,a,s,l=(t=t||{}).tickModel||this.getTickModel(),h=I(function(t,e){var n,i,r,o,a;return"category"===t.type?(e=e,(a=kd(r=Td(n=t,"ticks"),o=_d(e)))||(e.get("show")&&!n.scale.isBlank()||[],Id(r,o,{ticks:P(o)?Ad(n,o,!0):"auto"===o?(i=(a=Cd(n,n.getLabelModel())).labelCategoryInterval,I(a.labels,(function(t){return t.tickValue}))):Dd(n,i=o,!0),tickCategoryInterval:i}))):{ticks:t.scale.getTicks()}}(this,l).ticks,(function(t){return{coord:this.dataToCoord(t),tickValue:t}}),this);function u(t,e){return t=Ra(t),e=Ra(e),a?e<t:t<e}return e=this,n=h,l=l=l.get("alignWithLabel"),t=t.clamp,s=n.length,e.onBand&&!l&&s&&(l=e.getExtent(),1===s?(n[0].coord=l[0],i=n[1]={coord:l[0]}):(o=n[s-1].tickValue-n[0].tickValue,r=(n[s-1].coord-n[0].coord)/o,k(n,(function(t){t.coord-=r/2})),e=1+(o=e.scale.getExtent())[1]-n[s-1].tickValue,i={coord:n[s-1].coord+r*e},n.push(i)),a=l[0]>l[1],u(n[0].coord,l[0])&&(t?n[0].coord=l[0]:n.shift()),t&&u(l[0],n[0].coord)&&n.unshift({coord:l[0]}),u(l[1],i.coord)&&(t?i.coord=l[1]:n.pop()),t)&&u(i.coord,l[1])&&n.push({coord:l[1]}),h},getMinorTicksCoords:function(){var t;return"ordinal"===this.scale.type?[]:(t=this.model.getModel("minorTick").get("splitNumber"),I(this.scale.getMinorTicks(t=0<t&&t<100?t:5),(function(t){return I(t,(function(t){return{coord:this.dataToCoord(t),tickValue:t}}),this)}),this))},getViewLabels:function(){return function(t){return"category"===t.type?(r=(i=t).getLabelModel(),o=Cd(i,r),!r.get("show")||i.scale.isBlank()?{labels:[],labelCategoryInterval:o.labelCategoryInterval}:o):(r=(e=t).scale.getTicks(),n=vd(e),{labels:I(r,(function(t,i){return{formattedLabel:n(t,i),rawLabel:e.scale.getLabel(t),tickValue:t}}))});var e,n,i,r,o}(this).labels},getLabelModel:function(){return this.model.getModel("axisLabel")},getTickModel:function(){return this.model.getModel("axisTick")},getBandWidth:function(){var t=this._extent,e=this.scale.getExtent();return 0===(e=e[1]-e[0]+(this.onBand?1:0))&&(e=1),t=Math.abs(t[1]-t[0]),Math.abs(t)/e},isHorizontal:null,getRotate:null,calculateCategoryInterval:function(){r=(n=f=this).getLabelModel();var t={axisRotate:n.getRotate?n.getRotate():n.isHorizontal&&!n.isHorizontal()?90:0,labelRotate:r.get("rotate")||0,font:r.getFont()},e=vd(f),n=(t.axisRotate-t.labelRotate)/180*Math.PI,i=(r=f.scale).getExtent(),r=r.count();if(i[1]-i[0]<1)return 0;for(var o=1,a=(40<r&&(o=Math.max(1,Math.floor(r/40))),i[0]),s=f.dataToCoord(a+1)-f.dataToCoord(a),l=Math.abs(s*Math.cos(n)),h=(s=Math.abs(s*Math.sin(n)),0),u=0;a<=i[1];a+=o){var c=1.3*(d=bn(e(a),t.font,"center","top")).width,d=1.3*d.height;h=Math.max(h,c,7),u=Math.max(u,d,7)}n=h/l,l=u/s,isNaN(n)&&(n=1/0),isNaN(l)&&(l=1/0),s=Math.max(0,Math.floor(Math.min(n,l))),n=Sd(f.model),l=f.getExtent();var f=n.lastAutoInterval,p=n.lastTickCount;return null!=f&&null!=p&&Math.abs(f-s)<=1&&Math.abs(p-r)<=1&&s<f&&n.axisExtend0===l[0]&&n.axisExtend1===l[1]?s=f:(n.lastTickCount=r,n.lastAutoInterval=s,n.axisExtend0=l[0],n.axisExtend1=l[1]),s}},Ed.prototype={constructor:Ed,index:0,getAxesOnZeroOf:null,model:null,isHorizontal:function(){var t=this.position;return"top"===t||"bottom"===t},getGlobalExtent:function(t){var e=this.getExtent();return e[0]=this.toGlobalCoord(e[0]),e[1]=this.toGlobalCoord(e[1]),t&&e[0]>e[1]&&e.reverse(),e},getOtherAxis:function(){this.grid.getOtherAxis()},pointToData:function(t,e){return this.coordToData(this.toLocalCoord(t["x"===this.dim?0:1]),e)},toLocalCoord:null,toGlobalCoord:null},S(Ed,Ld),ka={show:!0,zlevel:0,z:0,inverse:!1,name:"",nameLocation:"end",nameRotate:null,nameTruncate:{maxWidth:null,ellipsis:"...",placeholder:"."},nameTextStyle:{},nameGap:15,silent:!1,triggerEvent:!1,tooltip:{show:!1},axisPointer:{},axisLine:{show:!0,onZero:!0,onZeroAxisIndex:null,lineStyle:{color:"#333",width:1,type:"solid"},symbol:["none","none"],symbolSize:[10,15]},axisTick:{show:!0,inside:!1,length:5,lineStyle:{width:1}},axisLabel:{show:!0,inside:!1,rotate:0,showMinLabel:null,showMaxLabel:null,margin:8,fontSize:12},splitLine:{show:!0,lineStyle:{color:["#ccc"],width:1,type:"solid"}},splitArea:{show:!1,areaStyle:{color:["rgba(250,250,250,0.3)","rgba(200,200,200,0.3)"]}}};var zd={},Rd=(zd.categoryAxis=v({boundaryGap:!0,deduplication:null,splitLine:{show:!1},axisTick:{alignWithLabel:!1,interval:"auto"},axisLabel:{interval:"auto"}},ka),zd.valueAxis=v({boundaryGap:[0,0],splitNumber:5,minorTick:{show:!1,splitNumber:5,length:3,lineStyle:{}},minorSplitLine:{show:!1,lineStyle:{color:"#eee",width:1}}},ka),zd.timeAxis=x({scale:!0,min:"dataMin",max:"dataMax"},zd.valueAxis),zd.logAxis=x({scale:!0,logBase:10},zd.valueAxis),["value","category","time","log"]);function Nd(t,e,n,i){k(Rd,(function(r){e.extend({type:t+"Axis."+r,mergeDefaultAndTheme:function(e,i){var o=this.layoutMode,a=o?as(e):{};v(e,i.getTheme().get(r+"Axis")),v(e,this.getDefaultOption()),e.type=n(t,e),o&&os(e,a,o)},optionUpdated:function(){"category"===this.option.type&&(this.__ordinalMeta=Vc.createByAxisModel(this))},getCategories:function(t){var e=this.option;if("category"===e.type)return t?e.data:this.__ordinalMeta.categories},getOrdinalMeta:function(){return this.__ordinalMeta},defaultOption:function(t,e){for(var n=t[0],i=1,r=t.length;i<r;i++)n=v(n,t[i],!0);return n}([{},zd[r+"Axis"],i])})})),cs.registerSubTypeDefaulter(t+"Axis",L(n,t))}Ao={getMin:function(t){var e=this.option;return t=t||null==e.rangeStart?e.min:e.rangeStart,this.axis&&null!=t&&"dataMin"!==t&&"function"!=typeof t&&!F(t)?this.axis.scale.parse(t):t},getMax:function(t){var e=this.option;return t=t||null==e.rangeEnd?e.max:e.rangeEnd,this.axis&&null!=t&&"dataMax"!==t&&"function"!=typeof t&&!F(t)?this.axis.scale.parse(t):t},getNeedCrossZero:function(){var t=this.option;return null==t.rangeStart&&null==t.rangeEnd&&!t.scale},getCoordSysModel:Q,setRange:function(t,e){this.option.rangeStart=t,this.option.rangeEnd=e},resetRange:function(){this.option.rangeStart=this.option.rangeEnd=null}};var Bd=cs.extend({type:"cartesian2dAxis",axis:null,init:function(){Bd.superApply(this,"init",arguments),this.resetRange()},mergeOption:function(){Bd.superApply(this,"mergeOption",arguments),this.resetRange()},restoreData:function(){Bd.superApply(this,"restoreData",arguments),this.resetRange()},getCoordSysModel:function(){return this.ecModel.queryComponents({mainType:"grid",index:this.option.gridIndex,id:this.option.gridId})[0]}});function Fd(t,e){return e.type||(e.data?"category":"value")}function Vd(t,e){return t.getCoordSysModel()===e}function Hd(t,e,n){this._coordsMap={},this._coordsList=[],this._axesMap={},this._axesList=[],this._initCartesian(t,e,n),this.model=t}function Wd(t,e,n,i){n.getAxesOnZeroOf=function(){return r?[r]:[]};var r,o=t[e];if(e=(t=n.model).get("axisLine.onZero"),n=t.get("axisLine.onZeroAxisIndex"),e){if(null!=n)Gd(o[n])&&(r=o[n]);else for(var a in o)if(o.hasOwnProperty(a)&&Gd(o[a])&&!i[s(o[a])]){r=o[a];break}r&&(i[s(r)]=!0)}function s(t){return t.dim+"_"+t.index}}function Gd(t){return t&&"category"!==t.type&&"time"!==t.type&&(e=(t=(t=t).scale.getExtent())[0],t=t[1],!(0<e&&0<t||e<0&&t<0));var e}v(Bd.prototype,Ao),Nd("x",Bd,Fd,lr={offset:0}),Nd("y",Bd,Fd,lr),cs.extend({type:"grid",dependencies:["xAxis","yAxis"],layoutMode:"box",coordinateSystem:null,defaultOption:{show:!1,zlevel:0,z:0,left:"10%",top:60,right:"10%",bottom:60,containLabel:!1,backgroundColor:"rgba(0,0,0,0)",borderWidth:1,borderColor:"#ccc"}}),(Ta=Hd.prototype).type="grid",Ta.axisPointerEnabled=!0,Ta.getRect=function(){return this._rect},Ta.update=function(t,e){var n=this._axesMap,i=(this._updateScale(t,this.model),k(n.x,(function(t){yd(t.scale,t.model)})),k(n.y,(function(t){yd(t.scale,t.model)})),{});k(n.x,(function(t){Wd(n,"y",t,i)})),k(n.y,(function(t){Wd(n,"x",t,i)})),this.resize(this.model,e)},Ta.resize=function(t,e,n){var i=function(t,e,n){n=Ua(n||0);var i=e.width,r=e.height,o=za(t.left,i),a=za(t.top,r),s=(e=za(t.right,i),za(t.bottom,r)),l=za(t.width,i),h=za(t.height,r),u=n[2]+n[0],c=n[1]+n[3],d=t.aspect;switch(isNaN(l)&&(l=i-e-c-o),isNaN(h)&&(h=r-s-u-a),null!=d&&(isNaN(l)&&isNaN(h)&&(i/r<d?l=.8*i:h=.8*r),isNaN(l)&&(l=d*h),isNaN(h))&&(h=l/d),isNaN(o)&&(o=i-e-l-c),isNaN(a)&&(a=r-s-h-u),t.left||t.right){case"center":o=i/2-l/2-n[3];break;case"right":o=i-l-c}switch(t.top||t.bottom){case"middle":case"center":a=r/2-h/2-n[0];break;case"bottom":a=r-h-u}return o=o||0,a=a||0,isNaN(l)&&(l=i-c-o-(e||0)),isNaN(h)&&(h=r-u-a-(s||0)),(d=new Be(o+n[3],a+n[0],l,h)).margin=n,d}(t.getBoxLayoutParams(),{width:e.getWidth(),height:e.getHeight()}),r=(this._rect=i,this._axesList);function o(){k(r,(function(t){var e,n,r=t.isHorizontal(),o=r?[0,i.width]:[0,i.height],a=t.inverse?1:0;t.setExtent(o[a],o[1-a]),o=t,e=r?i.x:i.y,a=o.getExtent(),n=a[0]+a[1],o.toGlobalCoord="x"===o.dim?function(t){return t+e}:function(t){return n-t+e},o.toLocalCoord="x"===o.dim?function(t){return t-e}:function(t){return n-t+e}}))}o(),!n&&t.get("containLabel")&&(k(r,(function(t){var e,n,r;t.model.get("axisLabel.inside")||(e=function(t){var e=t.model,n=t.scale;if(e.get("axisLabel.show")&&!n.isBlank()){e="category"===t.type;var i,r,o=n.getExtent(),a=e?n.count():(i=n.getTicks()).length,s=t.getLabelModel(),l=vd(t),h=1;40<a&&(h=Math.ceil(a/40));for(var u,c,d,f=0;f<a;f+=h){var p=l(i?i[f]:o[0]+f),g=(p=p=s.getTextRect(p),c=g=c=void 0,u=(u=s.get("rotate")||0)*Math.PI/180,c=(p=p.plain()).width,g=p.height,d=c*Math.abs(Math.cos(u))+Math.abs(g*Math.sin(u)),c=c*Math.abs(Math.sin(u))+Math.abs(g*Math.cos(u)),new Be(p.x,p.y,d,c));r?r.union(g):r=g}return r}}(t))&&(n=t.isHorizontal()?"height":"width",r=t.model.get("axisLabel.margin"),i[n]-=e[n]+r,"top"===t.position?i.y+=e.height+r:"left"===t.position&&(i.x+=e.width+r))})),o())},Ta.getAxis=function(t,e){var n=this._axesMap[t];if(null!=n){if(null==e)for(var i in n)if(n.hasOwnProperty(i))return n[i];return n[e]}},Ta.getAxes=function(){return this._axesList.slice()},Ta.getCartesian=function(t,e){if(null!=t&&null!=e)return this._coordsMap["x"+t+"y"+e];z(t)&&(e=t.yAxisIndex,t=t.xAxisIndex);for(var n=0,i=this._coordsList;n<i.length;n++)if(i[n].getAxis("x").index===t||i[n].getAxis("y").index===e)return i[n]},Ta.getCartesians=function(){return this._coordsList.slice()},Ta.convertToPixel=function(t,e,n){return(t=this._findConvertTarget(t,e)).cartesian?t.cartesian.dataToPoint(n):t.axis?t.axis.toGlobalCoord(t.axis.dataToCoord(n)):null},Ta.convertFromPixel=function(t,e,n){return(t=this._findConvertTarget(t,e)).cartesian?t.cartesian.pointToData(n):t.axis?t.axis.coordToData(t.axis.toLocalCoord(n)):null},Ta._findConvertTarget=function(t,e){var n,i,r=e.seriesModel,o=e.xAxisModel||r&&r.getReferringComponents("xAxis")[0],a=e.yAxisModel||r&&r.getReferringComponents("yAxis")[0],s=(e=e.gridModel,this._coordsList);return r?M(s,n=r.coordinateSystem)<0&&(n=null):o&&a?n=this.getCartesian(o.componentIndex,a.componentIndex):o?i=this.getAxis("x",o.componentIndex):a?i=this.getAxis("y",a.componentIndex):e&&e.coordinateSystem===this&&(n=this._coordsList[0]),{cartesian:n,axis:i}},Ta.containPoint=function(t){var e=this._coordsList[0];if(e)return e.containPoint(t)},Ta._initCartesian=function(t,e,n){var i={left:!1,right:!1,top:!1,bottom:!1},r={x:{},y:{}},o={x:0,y:0};function a(e){return function(n,a){var s,l;Vd(n,t)&&(s=n.get("position"),"x"===e?"top"!==s&&"bottom"!==s&&(s=i.bottom?"top":"bottom"):"left"!==s&&"right"!==s&&(s=i.left?"right":"left"),i[s]=!0,l="category"===(s=new Ed(e,function(t,e){if(e=e||t.get("type"))switch(e){case"category":return new Xc(t.getOrdinalMeta?t.getOrdinalMeta():t.getCategories(),[1/0,-1/0]);case"value":return new $c;default:return(Fc.getClass(e)||$c).create(t)}}(n),[0,0],n.get("type"),s)).type,s.onBand=l&&n.get("boundaryGap"),s.inverse=n.get("inverse"),(n.axis=s).model=n,s.grid=this,s.index=a,this._axesList.push(s),r[e][a]=s,o[e]++)}}e.eachComponent("xAxis",a("x"),this),e.eachComponent("yAxis",a("y"),this),o.x&&o.y?k((this._axesMap=r).x,(function(e,n){k(r.y,(function(i,r){var o=new Md(r="x"+n+"y"+r);o.grid=this,o.model=t,this._coordsMap[r]=o,this._coordsList.push(o),o.addAxis(e),o.addAxis(i)}),this)}),this):(this._axesMap={},this._axesList=[])},Ta._updateScale=function(t,e){function n(t,e){k(t.mapDimension(e.dim,!0),(function(n){var i;e.scale.unionExtentFromData(t,$u(i=t,n=n)?i.getCalculationInfo("stackResultDimension"):n)}))}k(this._axesList,(function(t){t.scale.setExtent(1/0,-1/0)})),t.eachSeries((function(t){var i,r;qd(t)&&(r=(i=Ud(t))[0],i=i[1],Vd(r,e))&&Vd(i,e)&&(r=this.getCartesian(r.componentIndex,i.componentIndex),i=t.getData(),t=r.getAxis("x"),r=r.getAxis("y"),"list"===i.type)&&(n(i,t),n(i,r))}),this)},Ta.getTooltipAxes=function(t){var e=[],n=[];return k(this.getCartesians(),(function(i){var r=null!=t&&"auto"!==t?i.getAxis(t):i.getBaseAxis();i=i.getOtherAxis(r),M(e,r)<0&&e.push(r),M(n,i)<0&&n.push(i)})),{baseAxes:e,otherAxes:n}};var Xd=["xAxis","yAxis"];function Ud(t){return I(Xd,(function(n){var i=t.getReferringComponents(n)[0];if(e&&!i)throw new Error(n+' "'+V(t.get(n+"Index"),t.get(n+"Id"),0)+'" not found');return i}))}function qd(t){return"cartesian2d"===t.get("coordinateSystem")}function Yd(t,e){this.opt=e,this.axisModel=t,x(e,{labelOffset:0,nameDirection:1,tickDirection:1,labelDirection:1,silent:!0}),this.group=new Fe,(t=new Fe({position:e.position.slice(),rotation:e.rotation})).updateTransform(),this._transform=t.transform,this._dumbGroup=t}Hd.create=function(t,n){var i=[];return t.eachComponent("grid",(function(e,r){var o=new Hd(e,t,n);o.name="grid_"+r,o.resize(e,n,!0),e.coordinateSystem=o,i.push(o)})),t.eachSeries((function(t){if(qd(t)){var n=Ud(t),i=n[0],r=(n=n[1],i.getCoordSysModel());if(e){if(!r)throw new Error('Grid "'+V(i.get("gridIndex"),i.get("gridId"),0)+'" not found');if(i.getCoordSysModel()!==n.getCoordSysModel())throw new Error("xAxis and yAxis must use the same grid")}r=r.coordinateSystem,t.coordinateSystem=r.getCartesian(i.componentIndex,n.componentIndex)}})),i},Hd.dimensions=Hd.prototype.dimensions=Md.prototype.dimensions,Hs.register("cartesian2d",Hd);var jd=Math.PI,Zd=(Yd.prototype={constructor:Yd,hasBuilder:function(t){return!!Zd[t]},add:function(t){Zd[t].call(this)},getGroup:function(){return this.group}},{axisLine:function(){var t,e,n,i,r,o,a,s=this.opt,l=this.axisModel;l.get("axisLine.show")&&(e=this.axisModel.axis.getExtent(),r=this._transform,t=[e[0],0],e=[e[1],0],r&&(lt(t,t,r),lt(e,e,r)),n=_({lineCap:"round"},l.getModel("axisLine.lineStyle").getLineStyle()),this.group.add(new Ho({anid:"line",subPixelOptimize:!0,shape:{x1:t[0],y1:t[1],x2:e[0],y2:e[1]},style:n,strokeContainThreshold:s.strokeContainThreshold||5,silent:!0,z2:1})),i=l.get("axisLine.symbol"),r=l.get("axisLine.symbolSize"),"number"==typeof(l=l.get("axisLine.symbolOffset")||0)&&(l=[l,l]),null!=i)&&("string"==typeof i&&(i=[i,i]),o=(r="string"!=typeof r&&"number"!=typeof r?r:[r,r])[0],a=r[1],k([{rotate:s.rotation+Math.PI/2,offset:l[0],r:0},{rotate:s.rotation-Math.PI/2,offset:l[1],r:Math.sqrt((t[0]-e[0])*(t[0]-e[0])+(t[1]-e[1])*(t[1]-e[1]))}],(function(e,r){var l;"none"!==i[r]&&null!=i[r]&&(r=nc(i[r],-o/2,-a/2,o,a,n.stroke,!0),l=e.r+e.offset,l=[t[0]+l*Math.cos(s.rotation),t[1]-l*Math.sin(s.rotation)],r.attr({rotation:e.rotate,position:l,silent:!0,z2:11}),this.group.add(r))}),this))},axisTickLabel:function(){var t,e,n,i,r=this.axisModel,o=this.opt,a=function(t,e,n){var i=e.axis,r=e.getModel("axisTick");if(r.get("show")&&!i.scale.isBlank()){for(var o=r.getModel("lineStyle"),a=(n=n.tickDirection*r.get("length"),nf(i.getTicksCoords(),t._transform,n,x(o.getLineStyle(),{stroke:e.get("axisLine.lineStyle.color")}),"ticks")),s=0;s<a.length;s++)t.group.add(a[s]);return a}}(this,r,o),s=function(t,e,n){var i,r,o,a,s,l,h,u,c=e.axis,d=V(n.axisLabelShow,e.get("axisLabel.show"));if(d&&!c.scale.isBlank())return i=e.getModel("axisLabel"),r=i.get("margin"),d=c.getViewLabels(),o=(V(n.labelRotate,i.get("rotate"))||0)*jd/180,a=Kd(n.rotation,o,n.labelDirection),s=e.getCategories&&e.getCategories(!0),l=[],h=Qd(e),u=e.get("triggerEvent"),k(d,(function(o,d){var f=o.tickValue,p=o.formattedLabel,g=(o=o.rawLabel,i),m=(g=s&&s[f]&&s[f].textStyle?new Da(s[f].textStyle,i,e.ecModel):g).getTextColor()||e.get("axisLine.lineStyle.color"),y=[c.dataToCoord(f),n.labelOffset+n.labelDirection*r];ga((y=new Do({anid:"label_"+f,position:y,rotation:a.rotation,silent:h,z2:10})).style,g,{text:p,textAlign:g.getShallow("align",!0)||a.textAlign,textVerticalAlign:g.getShallow("verticalAlign",!0)||g.getShallow("baseline",!0)||a.textVerticalAlign,textFill:"function"==typeof m?m("category"===c.type?o:"value"===c.type?f+"":f,d):m}),u&&(y.eventData=$d(e),y.eventData.targetType="axisLabel",y.eventData.value=o),t._dumbGroup.add(y),y.updateTransform(),l.push(y),t.group.add(y),y.decomposeTransform()})),l}(this,r,o),l=(s=s,a=a,xd((t=r).axis)||(h=t.get("axisLabel.showMinLabel"),t=t.get("axisLabel.showMaxLabel"),a=a||[],d=(s=s||[])[0],u=s[1],e=s[s.length-1],s=s[s.length-2],n=a[0],c=a[1],i=a[a.length-1],a=a[a.length-2],!1===h?(Jd(d),Jd(n)):tf(d,u)&&(h?(Jd(u),Jd(c)):(Jd(d),Jd(n))),!1===t?(Jd(e),Jd(i)):tf(s,e)&&(t?(Jd(s),Jd(a)):(Jd(e),Jd(i)))),this),h=r,u=o,c=h.axis,d=h.getModel("minorTick");if(d.get("show")&&!c.scale.isBlank()){var f=c.getMinorTicksCoords();if(f.length){c=d.getModel("lineStyle");for(var p=u.tickDirection*d.get("length"),g=x(c.getLineStyle(),x(h.getModel("axisTick").getLineStyle(),{stroke:h.get("axisLine.lineStyle.color")})),m=0;m<f.length;m++)for(var y=nf(f[m],l._transform,p,g,"minorticks_"+m),v=0;v<y.length;v++)l.group.add(y[v])}}},axisName:function(){var t,e,n,i,r,o,a,s,l=this.opt,h=this.axisModel,u=V(l.axisName,h.get("name"));u&&(s=h.get("nameLocation"),i=l.nameDirection,t=h.getModel("nameTextStyle"),a=h.get("nameGap")||0,e=(o=this.axisModel.axis.getExtent())[0]>o[1]?-1:1,e=["start"===s?o[0]-e*a:"end"===s?o[1]+e*a:(o[0]+o[1])/2,ef(s)?l.labelOffset+i*a:0],null!=(a=h.get("nameRotate"))&&(a=a*jd/180),ef(s)?n=Kd(l.rotation,null!=a?a:l.rotation,i):(n=function(t,e,n,i){var r;return n=Ba(n-t.rotation),t=i[0]>i[1],i="start"===e&&!t||"start"!==e&&t,{rotation:n,textAlign:e=Fa(n-jd/2)?(r=i?"bottom":"top","center"):Fa(n-1.5*jd)?(r=i?"top":"bottom","center"):(r="middle",n<1.5*jd&&jd/2<n?i?"left":"right":i?"right":"left"),textVerticalAlign:r}}(l,s,a||0,o),null!=(r=l.axisNameAvailableWidth)&&(r=Math.abs(r/Math.sin(n.rotation)),isFinite(r)||(r=null))),i=t.getFont(),a=(s=h.get("nameTruncate",!0)||{}).ellipsis,o=V(l.nameTruncateMaxWidth,s.maxWidth,r),l=null!=a&&null!=o?ts(u,o,i,a,{minChar:2,placeholder:s.placeholder}):u,r=h.get("tooltip",!0),(a={componentType:o=h.mainType,name:u,$vars:["name"]})[o+"Index"]=h.componentIndex,ga((s=new Do({anid:"name",__fullText:u,__truncatedText:l,position:e,rotation:n.rotation,silent:Qd(h),z2:1,tooltip:r&&r.show?_({content:u,formatter:function(){return u},formatterParams:a},r):null})).style,t,{text:l,textFont:i,textFill:t.getTextColor()||h.get("axisLine.lineStyle.color"),textAlign:t.get("align")||n.textAlign,textVerticalAlign:t.get("verticalAlign")||n.textVerticalAlign}),h.get("triggerEvent")&&(s.eventData=$d(h),s.eventData.targetType="axisName",s.eventData.name=u),this._dumbGroup.add(s),s.updateTransform(),this.group.add(s),s.decomposeTransform())}}),$d=Yd.makeAxisEventDataBase=function(t){var e={componentType:t.mainType,componentIndex:t.componentIndex};return e[t.mainType+"Index"]=t.componentIndex,e},Kd=Yd.innerTextLayout=function(t,e,n){var i;return{rotation:e=Ba(e-t),textAlign:t=Fa(e)?(i=0<n?"top":"bottom","center"):Fa(e-jd)?(i=0<n?"bottom":"top","center"):(i="middle",0<e&&e<jd?0<n?"right":"left":0<n?"left":"right"),textVerticalAlign:i}},Qd=Yd.isLabelSilent=function(t){var e=t.get("tooltip");return t.get("silent")||!(t.get("triggerEvent")||e&&e.show)};function Jd(t){t&&(t.ignore=!0)}function tf(t,e){var n,i=t&&t.getBoundingRect().clone(),r=e&&e.getBoundingRect().clone();if(i&&r)return Wt(n=Ft([]),n,-t.rotation),i.applyTransform(Vt([],n,t.getLocalTransform())),r.applyTransform(Vt([],n,e.getLocalTransform())),i.intersect(r)}function ef(t){return"middle"===t||"center"===t}function nf(t,e,n,i,r){for(var o=[],a=[],s=[],l=0;l<t.length;l++){var h=t[l].coord;a[0]=h,s[a[1]=0]=h,s[1]=n,e&&(lt(a,a,e),lt(s,s,e)),h=new Ho({anid:r+"_"+t[l].tickValue,subPixelOptimize:!0,shape:{x1:a[0],y1:a[1],x2:s[0],y2:s[1]},style:i,z2:2,silent:!0}),o.push(h)}return o}function rf(t){var e=(t.ecModel.getComponent("axisPointer")||{}).coordSysAxesInfo;return e&&e.axesInfo[t.type+"||"+t.id]}var of=_u({type:"axis",_axisPointer:null,axisPointerClass:null,render:function(t,e,n,i){var r,o,a,s,l,h;this.axisPointerClass&&(r=rf(r=t))&&(l=r.axisPointerModel,o=r.axis.scale,a=l.option,h=l.get("status"),null!=(s=l.get("value"))&&(s=o.parse(s)),l=!!l.get("handle.show"),null==h&&(a.status=l?"show":"hide"),(h=o.getExtent().slice())[0]>h[1]&&h.reverse(),(s=null==s||s>h[1]?h[1]:s)<h[0]&&(s=h[0]),a.value=s,l)&&(a.status=r.axis.scale.isBlank()?"hide":"show"),of.superApply(this,"render",arguments),af(this,t,0,n,0,!0)},updateAxisPointer:function(t,e,n,i,r){af(this,t,0,n,0,!1)},remove:function(t,e){var n=this._axisPointer;n&&n.remove(e),of.superApply(this,"remove",arguments)},dispose:function(t,e){sf(this,e),of.superApply(this,"dispose",arguments)}});function af(t,e,n,i,r,o){var a,s=of.getAxisPointerClass(t.axisPointerClass);s&&((a=(a=rf(a=e))&&a.axisPointerModel)?(t._axisPointer||(t._axisPointer=new s)).render(e,a,i,o):sf(t,i))}function sf(t,e,n){var i=t._axisPointer;i&&i.dispose(e,n),t._axisPointer=null}var lf=[];of.registerAxisPointerClass=function(t,n){if(e&&lf[t])throw new Error("axisPointer "+t+" exists");lf[t]=n},of.getAxisPointerClass=function(t){return t&&lf[t]};var hf,uf=["axisLine","axisTickLabel","axisName"],cf=["splitArea","splitLine","minorSplitLine"],df=of.extend({type:"cartesianAxis",axisPointerClass:"CartesianAxisPointer",render:function(t,e,n,i){this.group.removeAll();var r,o,a,s,l,h,u,c,d,f,p,g,m,y,v,x=this._axisGroup;function w(t){var e={position:et(t.position),rotation:t.rotation};return t.shape&&(e.shape=_({},t.shape)),e}this._axisGroup=new Fe,this.group.add(this._axisGroup),t.get("show")&&(r=t.getCoordSysModel(),o=t,a=a||{},f=(f=r).coordinateSystem,s={},g=(p=o.axis).getAxesOnZeroOf()[0],l=p.position,h=g?"onZero":l,p=p.dim,f=[(f=f.getRect()).x,f.x+f.width,f.y,f.y+f.height],u={left:0,right:1,top:0,bottom:1,onZero:2},c=o.get("offset")||0,c="x"===p?[f[2]-c,f[3]+c]:[f[0]-c,f[1]+c],g&&(d=g.toGlobalCoord(g.dataToCoord(0)),c[u.onZero]=Math.max(Math.min(d,c[1]),c[0])),s.position=["y"===p?c[u[h]]:f[0],"x"===p?c[u[h]]:f[3]],s.rotation=Math.PI/2*("x"===p?0:1),s.labelDirection=s.tickDirection=s.nameDirection={top:-1,bottom:1,left:-1,right:1}[l],s.labelOffset=g?c[u[l]]-c[u.onZero]:0,o.get("axisTick.inside")&&(s.tickDirection=-s.tickDirection),V(a.labelInside,o.get("axisLabel.inside"))&&(s.labelDirection=-s.labelDirection),d=o.get("axisLabel.rotate"),s.labelRotate="top"===h?-d:d,s.z2=1,f=new Yd(t,s),k(uf,f.add,f),this._axisGroup.add(f.getGroup()),k(cf,(function(e){t.get(e+".show")&&this["_"+e](t,r)}),this),p=x,g=this._axisGroup,m=t,p&&g&&(v={},p.traverse((function(t){!t.isGroup&&t.anid&&(v[t.anid]=t)})),y=v,g.traverse((function(t){var e,n;!t.isGroup&&t.anid&&(e=y[t.anid])&&(n=w(t),t.attr(w(e)),wa(t,n,m,t.dataIndex))}))),df.superCall(this,"render",t,e,n,i))},remove:function(){this.__splitAreaColors=null},_splitLine:function(t,e){var n=t.axis;if(!n.scale.isBlank())for(var i=(t=t.getModel("splitLine")).getModel("lineStyle"),r=O(r=i.get("color"))?r:[r],o=e.coordinateSystem.getRect(),a=n.isHorizontal(),s=0,l=n.getTicksCoords({tickModel:t}),h=[],u=[],c=i.getLineStyle(),d=0;d<l.length;d++){var f=n.toGlobalCoord(l[d].coord),p=(a?(h[0]=f,h[1]=o.y,u[0]=f,u[1]=o.y+o.height):(h[0]=o.x,h[1]=f,u[0]=o.x+o.width,u[1]=f),f=s++%r.length,l[d].tickValue);this._axisGroup.add(new Ho({anid:null!=p?"line_"+l[d].tickValue:null,subPixelOptimize:!0,shape:{x1:h[0],y1:h[1],x2:u[0],y2:u[1]},style:x({stroke:r[f]},c),silent:!0}))}},_minorSplitLine:function(t,e){var n=t.axis,i=(t=t.getModel("minorSplitLine").getModel("lineStyle"),e.coordinateSystem.getRect()),r=n.isHorizontal(),o=n.getMinorTicksCoords();if(o.length)for(var a=[],s=[],l=t.getLineStyle(),h=0;h<o.length;h++)for(var u=0;u<o[h].length;u++){var c=n.toGlobalCoord(o[h][u].coord);r?(a[0]=c,a[1]=i.y,s[0]=c,s[1]=i.y+i.height):(a[0]=i.x,a[1]=c,s[0]=i.x+i.width,s[1]=c),this._axisGroup.add(new Ho({anid:"minor_line_"+o[h][u].tickValue,subPixelOptimize:!0,shape:{x1:a[0],y1:a[1],x2:s[0],y2:s[1]},style:l,silent:!0}))}},_splitArea:function(t,e){var n=this._axisGroup,i=(t=t).axis;if(!i.scale.isBlank()){var r=(t=t.getModel("splitArea")).getModel("areaStyle"),o=r.get("color"),a=e.coordinateSystem.getRect(),s=i.getTicksCoords({tickModel:t,clamp:!0});if(s.length){var l=o.length,h=this.__splitAreaColors,u=K(),c=0;if(h)for(var d=0;d<s.length;d++){var f=h.get(s[d].tickValue);if(null!=f){c=(f+(l-1)*d)%l;break}}var p=i.toGlobalCoord(s[0].coord),g=r.getAreaStyle();for(o=O(o)?o:[o],d=1;d<s.length;d++){var m,y,v,_,w=i.toGlobalCoord(s[d].coord);p=i.isHorizontal()?(m=p,y=a.y,_=a.height,m+(v=w-m)):(m=a.x,y=p,v=a.width,y+(_=w-y)),null!=(w=s[d-1].tickValue)&&u.set(w,c),n.add(new Fo({anid:null!=w?"area_"+w:null,shape:{x:m,y:y,width:v,height:_},style:x({fill:o[c]},g),silent:!0})),c=(c+1)%l}this.__splitAreaColors=u}}}});df.extend({type:"xAxis"}),df.extend({type:"yAxis"}),_u({type:"grid",render:function(t,e){this.group.removeAll(),t.get("show")&&this.group.add(new Fo({shape:t.coordinateSystem.getRect(),style:x({fill:t.get("backgroundColor")},t.getItemStyle()),silent:!0,z2:-1}))}}),du((function(t){t.xAxis&&t.yAxis&&!t.grid&&(t.grid={})})),mu((hf=Ku="line",{seriesType:Ku,performRawSeries:!0,reset:function(t,e,n){var i=t.getData(),r=t.get("symbol"),o=t.get("symbolSize"),a=t.get("symbolKeepAspect"),s=t.get("symbolRotate"),l=P(r),h=P(o),u=P(s),c=l||h||u,d=!l&&r?r:"circle",f=h?null:o;if(i.setVisual({legendSymbol:hf||d,symbol:d,symbolSize:f,symbolKeepAspect:a,symbolRotate:s}),!e.isSeriesFiltered(t))return{dataEach:i.hasItemOption||c?function(e,n){var i,a,d,f;c&&(f=t.getRawValue(n),i=t.getDataParams(n),l&&e.setItemVisual(n,"symbol",r(f,i)),h&&e.setItemVisual(n,"symbolSize",o(f,i)),u)&&e.setItemVisual(n,"symbolRotate",s(f,i)),e.hasItemOption&&(i=(f=e.getItemModel(n)).getShallow("symbol",!0),a=f.getShallow("symbolSize",!0),d=f.getShallow("symbolRotate",!0),f=f.getShallow("symbolKeepAspect",!0),null!=i&&e.setItemVisual(n,"symbol",i),null!=a&&e.setItemVisual(n,"symbolSize",a),null!=d&&e.setItemVisual(n,"symbolRotate",d),null!=f)&&e.setItemVisual(n,"symbolKeepAspect",f)}:null}}})),gu({seriesType:"line",plan:Gl(),reset:function(t){var e,n,i=t.getData(),r=t.coordinateSystem,o=t.pipelineContext.large;if(r)return e=I(r.dimensions,(function(t){return i.mapDimension(t)})).slice(0,2),n=e.length,t=i.getCalculationInfo("stackResultDimension"),$u(i,e[0])&&(e[0]=t),$u(i,e[1])&&(e[1]=t),n&&{progress:function(t,i){for(var a,s,l=t.end-t.start,h=o&&new Float32Array(l*n),u=t.start,c=0,d=[],f=[];u<t.end;u++)s=1===n?(a=i.get(e[0],u),!isNaN(a)&&r.dataToPoint(a,null,f)):(a=d[0]=i.get(e[0],u),s=d[1]=i.get(e[1],u),!isNaN(a)&&!isNaN(s)&&r.dataToPoint(d,null,f)),o?(h[c++]=s?s[0]:NaN,h[c++]=s?s[1]:NaN):i.setItemLayout(u,s&&s.slice()||[NaN,NaN]);o&&i.setLayout("symbolPoints",h)}}}}),fu(Sa.PROCESSOR.STATISTIC,{seriesType:"line",modifyOutputEnd:!0,reset:function(t,e,n){var i,r,o=t.getData(),a=t.get("sampling"),s=t.coordinateSystem;"cartesian2d"===s.type&&a&&(i=s.getBaseAxis(),s=s.getOtherAxis(i),i=i.getExtent(),i=Math.abs(i[1]-i[0]),1<(i=Math.round(o.count()/i)))&&("string"==typeof a?r=Bc[a]:"function"==typeof a&&(r=a),r)&&t.setData(o.downSample(o.mapDimension(s.dim),1/i,r,Nc))}}),t.PRIORITY=Sa,t.connect=function(t){var e;return O(t)&&(e=t,t=null,bh(e,(function(e){null!=e.group&&(t=e.group)})),t=t||"g_"+su++,bh(e,(function(e){e.group=t}))),ou[t]=!0,t},t.dataTool={},t.dependencies=Th,t.disConnect=hu,t.disconnect=wi,t.dispose=function(t){"string"==typeof t?t=ru[t]:t instanceof Oh||(t=uu(t)),t instanceof Oh&&!t.isDisposed()&&t.dispose()},t.extendChartView=function(t){return ql.extend(t)},t.extendComponentModel=function(t){return cs.extend(t)},t.extendComponentView=_u,t.extendSeriesModel=function(t){return El.extend(t)},t.getCoordinateSystemDimensions=function(t){if(t=Hs.get(t))return t.getDimensionsInfo?t.getDimensionsInfo():t.dimensions.slice()},t.getInstanceByDom=uu,t.getInstanceById=function(t){return ru[t]},t.getMap=function(t){return(t=function(t){return _h.get(t)}(t))&&t[0]&&{geoJson:t[0].geoJSON,specialAreas:t[0].specialAreas}},t.init=function(t,n,i){if(e){if(+"4.3.2".replace(".","")<+Th.zrender.replace(".",""))throw new Error("zrender/src 4.3.2 is too old for ECharts 4.9.0. Current version need ZRender "+Th.zrender+"+");if(!t)throw new Error("Initialize failed: invalid dom.")}var r,o,a=uu(t);return a?e&&console.warn("There is a chart instance already initialized on the dom."):(!e||!B(t)||"CANVAS"===t.nodeName.toUpperCase()||(t.clientWidth||i&&null!=i.width)&&(t.clientHeight||i&&null!=i.height)||console.warn("Can't get DOM width or height. Please check dom.clientWidth and dom.clientHeight. They should not be 0.For example, you may need to call this in the callback of window.onload."),(a=new Oh(t,n,i)).id="ec_"+au++,ru[a.id]=a,$i(t,lu,a.id),r=a,o="__connectUpdateStatus",bh(Kh,(function(t,e){r._messageCenter.on(e,(function(t){var e,n;!ou[r.group]||0===r[o]||t&&t.escapeConnect||(e=r.makeActionFromEvent(t),n=[],bh(ru,(function(t){t!==r&&t.group===r.group&&n.push(t)})),s(n,0),bh(n,(function(t){1!==t[o]&&t.dispatchAction(e)})),s(n,2))}))}))),a;function s(t,e){for(var n=0;n<t.length;n++)t[n][o]=e}},t.registerAction=pu,t.registerCoordinateSystem=function(t,e){Hs.register(t,e)},t.registerLayout=gu,t.registerLoading=vu,t.registerMap=function(t,n,i){!function(t,n,i){k(n=O(n)?n:n.svg?[{type:"svg",source:n.svg,specialAreas:n.specialAreas}]:(n.geoJson&&!n.features&&(i=n.specialAreas,n=n.geoJson),[{type:"geoJSON",source:n,specialAreas:i}]),(function(t){var n=t.type,i=("geoJson"===n&&(n=t.type="geoJSON"),xh[n]);e&&U(i,"Illegal map type: "+n),i(t)})),_h.set(t,n)}(t,n,i)},t.registerPostUpdate=function(t){tu.push(t)},t.registerPreprocessor=du,t.registerProcessor=fu,t.registerTheme=cu,t.registerVisual=mu,t.setCanvasCreator=function(t){var e;(e="createCanvas")===e&&(w=null),m[e]=t},t.version="4.9.0"}))}).call(this,n("c8ba"),n("bc2e").default)},d9a7:function(t,e,n){var i=n("4ea4");Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var r=i(n("970b")),o=i(n("5bc3")),a=function(){function t(e,n,i,o){(0,r.default)(this,t),this.ctx=e,this.canvasId=n,this.chart=null,this.isNew=i,i?this.canvasNode=o:this._initStyle(e),this._initEvent()}return(0,o.default)(t,[{key:"getContext",value:function(t){if("2d"===t)return this.ctx}},{key:"setChart",value:function(t){this.chart=t}},{key:"attachEvent",value:function(){}},{key:"detachEvent",value:function(){}},{key:"_initCanvas",value:function(t,e){t.util.getContext=function(){return e},t.util.$override("measureText",(function(t,n){return e.font=n||"12px sans-serif",e.measureText(t)}))}},{key:"_initStyle",value:function(t){var e=arguments,n=["fillStyle","strokeStyle","globalAlpha","textAlign","textBaseAlign","shadow","lineWidth","lineCap","lineJoin","lineDash","miterLimit","fontSize"];n.forEach((function(e){Object.defineProperty(t,e,{set:function(n){("fillStyle"!==e&&"strokeStyle"!==e||"none"!==n&&null!==n)&&t["set"+e.charAt(0).toUpperCase()+e.slice(1)](n)}})})),t.createRadialGradient=function(){return t.createCircularGradient(e)}}},{key:"_initEvent",value:function(){var t=this;this.event={},[{wxName:"touchStart",ecName:"mousedown"},{wxName:"touchMove",ecName:"mousemove"},{wxName:"touchEnd",ecName:"mouseup"},{wxName:"touchEnd",ecName:"click"}].forEach((function(e){t.event[e.wxName]=function(n){var i=n.touches[0];t.chart.getZr().handler.dispatch(e.ecName,{zrX:"tap"===e.wxName?i.clientX:i.x,zrY:"tap"===e.wxName?i.clientY:i.y})}}))}},{key:"width",get:function(){return this.canvasNode?this.canvasNode.width:0},set:function(t){this.canvasNode&&(this.canvasNode.width=t)}},{key:"height",get:function(){return this.canvasNode?this.canvasNode.height:0},set:function(t){this.canvasNode&&(this.canvasNode.height=t)}}]),t}();e.default=a}}]); 
 			}); 
		__wxRoute = 'pages/match/components/battle';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/battle.js';	define("pages/match/components/battle.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/battle"],{"0310":function(a,n,t){t.r(n);var e=t("b2eb"),c=t.n(e);for(var o in e)["default"].indexOf(o)<0&&function(a){t.d(n,a,(function(){return e[a]}))}(o);n.default=c.a},"127c":function(a,n,t){var e=t("9c1d"),c=t.n(e);c.a},"902e1":function(a,n,t){t.d(n,"b",(function(){return e})),t.d(n,"c",(function(){return c})),t.d(n,"a",(function(){}));var e=function(){var a=this,n=(a.$createElement,a._self._c,""!=a.match.clash_info.team_name_a&&null!=a.match.clash_info.team_name_a||!a.match.clash_info.one_limit_a?null:a.match.clash_info.one_limit_a.substring(0,4)),t=""!=a.match.clash_info.team_name_a&&null!=a.match.clash_info.team_name_a||!a.match.clash_info.one_limit_a?null:a.match.clash_info.one_limit_a.length,e=a.match.clash_info.user_id_a?a.match.clash_info.user_id_a.indexOf(a.match.serve_user)>=0&&2==a.match.status:null,c=2==a.match.status&&a.match.score_num?a.match.score_num.split(":"):null,o=""!=a.match.clash_info.team_name_b&&null!=a.match.clash_info.team_name_b||!a.match.clash_info.one_limit_b?null:a.match.clash_info.one_limit_b.substring(0,4),l=""!=a.match.clash_info.team_name_b&&null!=a.match.clash_info.team_name_b||!a.match.clash_info.one_limit_b?null:a.match.clash_info.one_limit_b.length,i=a.match.clash_info.user_id_b?a.match.clash_info.user_id_b.indexOf(a.match.serve_user)>=0&&2==a.match.status:null,s=2==a.match.status&&a.match.score_num?a.match.score_num.split(":"):null;a.$mp.data=Object.assign({},{$root:{g0:n,g1:t,g2:e,g3:c,g4:o,g5:l,g6:i,g7:s}})},c=[]},"9c1d":function(a,n,t){},b272:function(a,n,t){t.r(n);var e=t("902e1"),c=t("0310");for(var o in c)["default"].indexOf(o)<0&&function(a){t.d(n,a,(function(){return c[a]}))}(o);t("127c");var l=t("f0c5"),i=Object(l.a)(c.default,e.b,e.c,!1,null,"48fd3fc2",null,!1,e.a,void 0);n.default=i.exports},b2eb:function(a,n,t){(function(a){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var t={name:"battle",data:function(){return{ballSite:0}},props:{match:Object,table:Boolean},methods:{taptop:function(a){console.log(a)},goPlayerInfo:function(n,t){console.log("battle goPlayerInfo val",n);var e="",c="";1==t?(e=n.clash_info.name_a,c=n.clash_info.user_id_a):2==t&&(e=n.clash_info.name_b,c=n.clash_info.user_id_b);var o={id:c,user_name:e};a.navigateTo({url:"/pages/match/playinfo?query="+JSON.stringify(o)})}}};n.default=t}).call(this,t("543d").default)}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/battle-create-component",{"pages/match/components/battle-create-component":function(a,n,t){t("543d").createComponent(t("b272"))}},[["pages/match/components/battle-create-component"]]]); 
 			}); 	require("pages/match/components/battle.js");
 		__wxRoute = 'pages/match/components/matchdetail';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/matchdetail.js';	define("pages/match/components/matchdetail.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/matchdetail"],{"145a":function(e,t,n){var a=n("6d8b");n.n(a).a},"6d8b":function(e,t,n){},"9d28":function(e,t,n){n.r(t);var a=n("c395"),o=n.n(a);for(var c in a)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return a[e]}))}(c);t.default=o.a},bc57:function(e,t,n){n.r(t);var a=n("e85a"),o=n("9d28");for(var c in o)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(c);n("145a");var i=n("f0c5"),u=Object(i.a)(o.default,a.b,a.c,!1,null,"61f28f6f",null,!1,a.a,void 0);t.default=u.exports},c395:function(e,t,n){(function(e){var a=n("4ea4");Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,n("dc49");var o={mixins:[a(n("1c20")).default],components:{battle:function(){n.e("pages/match/components/battle").then(function(){return resolve(n("b272"))}.bind(null,n)).catch(n.oe)}},name:"over",props:{match:Object},data:function(){return{upOption:{isLock:!1,auto:!1,page:{num:1,size:10},noMoreSize:1,textNoMore:"没有更多了",empty:{tip:"~暂无数据~",icon:"http://cdn.uviewui.com/uview/empty/order.png"}},pickshow:!1,columns:[],group:[],nameId:0,value:"",groupId:"",page:0,pickervalue:"",pageshow:!1}},mounted:function(){},methods:{getWheelname:function(e){if(console.log(e),e)return e.replace(/^((第一阶段)|(第二阶段)|(\d区))/,"")},end:function(t){console.log(t),e.navigateTo({url:"/pages/match/have?query="+JSON.stringify(t)})}}};t.default=o}).call(this,n("543d").default)},e85a:function(e,t,n){n.d(t,"b",(function(){return a})),n.d(t,"c",(function(){return o})),n.d(t,"a",(function(){}));var a=function(){this.$createElement;var e=(this._self._c,this.getWheelname(this.match.wheel_name)),t=String(this.match.site).indexOf(","),n=-1!=t?this.match.site.split(","):null,a=null!=this.match.game_time?String(this.match.game_time).slice(0,5):null;this.$mp.data=Object.assign({},{$root:{m0:e,g0:t,g1:n,g2:a}})},o=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/matchdetail-create-component",{"pages/match/components/matchdetail-create-component":function(e,t,n){n("543d").createComponent(n("bc57"))}},[["pages/match/components/matchdetail-create-component"]]]); 
 			}); 	require("pages/match/components/matchdetail.js");
 		__wxRoute = 'pages/match/components/matchgoing';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/matchgoing.js';	define("pages/match/components/matchgoing.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/matchgoing"],{"174e":function(e,n,t){t.r(n);var o=t("c72f"),c=t("cb43");for(var a in c)["default"].indexOf(a)<0&&function(e){t.d(n,e,(function(){return c[e]}))}(a);t("89bc");var i=t("f0c5"),u=Object(i.a)(c.default,o.b,o.c,!1,null,"7709a86c",null,!1,o.a,void 0);n.default=u.exports},4996:function(e,n,t){},"89bc":function(e,n,t){var o=t("4996");t.n(o).a},c72f:function(e,n,t){t.d(n,"b",(function(){return o})),t.d(n,"c",(function(){return c})),t.d(n,"a",(function(){}));var o=function(){var e=this,n=(e.$createElement,e._self._c,e.__map(e.matches,(function(n,t){var o=e.__get_orig(n),c=e.getWheelname(n.wheel_name),a=String(n.site).indexOf(",");return{$orig:o,m0:c,g0:a,g1:-1!=a?n.site.split(","):null,g2:null!=n.game_time?String(n.game_time).slice(0,5):null}})));e.$mp.data=Object.assign({},{$root:{l0:n}})},c=[]},cb43:function(e,n,t){t.r(n);var o=t("cfc4"),c=t.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(a);n.default=c.a},cfc4:function(e,n,t){(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0,t("dc49");var o={components:{battle:function(){t.e("pages/match/components/battle").then(function(){return resolve(t("b272"))}.bind(null,t)).catch(t.oe)}},name:"over",props:{matches:Array},data:function(){return{upOption:{isLock:!1,auto:!1,page:{num:1,size:10},noMoreSize:1,textNoMore:"没有更多了",empty:{tip:"~暂无数据~",icon:"http://cdn.uviewui.com/uview/empty/order.png"}},pickshow:!1,columns:[],group:[],nameId:0,value:"",groupId:"",page:0,pickervalue:"",pageshow:!1}},mounted:function(){console.log(this.matches)},methods:{getWheelname:function(e){if(console.log(e),e)return e.replace(/^((第一阶段)|(第二阶段)|(\d区))/,"")},end:function(n){console.log(n),e.navigateTo({url:"/pages/match/have?query="+JSON.stringify(n)})}}};n.default=o}).call(this,t("543d").default)}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/matchgoing-create-component",{"pages/match/components/matchgoing-create-component":function(e,n,t){t("543d").createComponent(t("174e"))}},[["pages/match/components/matchgoing-create-component"]]]); 
 			}); 	require("pages/match/components/matchgoing.js");
 		__wxRoute = 'pages/match/components/notice';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/notice.js';	define("pages/match/components/notice.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/notice"],{"1cf8":function(e,t,n){var o=n("58e7");n.n(o).a},"41f8":function(e,t,n){n.r(t);var o=n("e269"),i=n.n(o);for(var u in o)["default"].indexOf(u)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(u);t.default=i.a},"58e7":function(e,t,n){},7829:function(e,t,n){n.r(t);var o=n("de38"),i=n("41f8");for(var u in i)["default"].indexOf(u)<0&&function(e){n.d(t,e,(function(){return i[e]}))}(u);n("1cf8");var s=n("f0c5"),c=Object(s.a)(i.default,o.b,o.c,!1,null,"df750f78",null,!1,o.a,void 0);t.default=c.exports},de38:function(e,t,n){n.d(t,"b",(function(){return i})),n.d(t,"c",(function(){return u})),n.d(t,"a",(function(){return o}));var o={mescrollUni:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(n.bind(null,"e395"))},uTabs:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-tabs/u-tabs")]).then(n.bind(null,"94e0"))},uButton:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-button/u-button")]).then(n.bind(null,"c8d2"))},uParse:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-parse/u-parse")]).then(n.bind(null,"8d33"))},uPopup:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-popup/u-popup")]).then(n.bind(null,"946e"))},"u-Form":function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u--form/u--form")]).then(n.bind(null,"e44d"))},uFormItem:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-form-item/u-form-item")]).then(n.bind(null,"9328"))},"u-Input":function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u--input/u--input")]).then(n.bind(null,"c42f"))}},i=function(){var e=this,t=(e.$createElement,e._self._c,e.getStutas(e.matchList)),n=0==e.tabId?e.__map(e.com_project,(function(t,n){return{$orig:e.__get_orig(t),g0:t.type.indexOf("团"),g1:t.type.indexOf("团")}})):null;e._isMounted||(e.e0=function(t){e.teamListShow=!1}),e.$mp.data=Object.assign({},{$root:{m0:t,l0:n}})},u=[]},e269:function(e,t,n){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=n("d176"),i=n("dc49"),u={props:{comId:Number},data:function(){return{list1:[{name:"组别项目"},{name:"赛事须知"}],tabId:0,colorObject:o.colorObject,statusList:"",com_project:[],matchList:{},listId:0,matchContent:"",oldTime:0,overTime:0,newTime:0,PdfFiel:"",teamListShow:!1,teamInfo:{group_id:0,phone:"",code:"",com_id:0},teamTime:0,teamTimer:"",teamSub:!1,user_type:0}},mounted:function(){this.getData()},methods:{choose:function(){e.openLocation({latitude:Number(this.matchList.lat),longitude:Number(this.matchList.lng),success:function(){console.log("success")}})},playp:function(){var t;console.log(this.matchList.major),t=this.matchList.major.replaceAll(/[^(\d+)]/g,""),console.log(t),e.makePhoneCall({phoneNumber:t,success:function(e){console.log(e)},fail:function(e){console.log(e)}})},getData:function(){var e=this;if(!this.comId)return!1;(0,i.com_project)(this.comId).then((function(t){e.matchList=t,t.com_project.forEach((function(e){e.age&&(e.age=e.age.replace(",","至"))})),console.log("getData res",t),e.listId=t.id,e.com_project=t.com_project,e.user_type=t.user_type;var n=e.matchList.apply_start_time.replaceAll("-","/"),o=e.matchList.end_time.replaceAll("-","/");console.log(n,o),e.oldTime=new Date(n).getTime(),e.overTime=new Date(o).getTime(),e.newTime=(new Date).getTime(),console.log(e.oldTime,e.overTime),2==e.matchList.status?e.newTime<e.oldTime?e.statusList="未开始":e.newTime>=e.oldTime&&e.newTime<=e.overTime?e.statusList="报名中":e.newTime>=e.overTime&&(e.statusList="未开始"):3==e.matchList.status?e.statusList="准备中":4==e.matchList.status?e.statusList="进行中":5==e.matchList.status&&(e.statusList="已结束")}))},getStutas:o.getStutas,go:function(){if(""==this.PdfFiel)return e.$u.toast("暂无竞赛规程");e.showLoading({title:"正在打开",mask:!0}),e.downloadFile({url:this.PdfFiel,success:function(t){var n=t.tempFilePath;setTimeout((function(){e.hideLoading()}),3e3),e.openDocument({filePath:n,fileType:"pdf",success:function(e){console.log("打开文档成功")}})}})},goSuccessful:function(){var t=this.listId;e.navigateTo({url:"successful?com_id="+t})},tabSwitch:function(e,t){var n=this;this.tabId=e.index,1==e.index&&(0,i.get_rule)({com_id:this.listId}).then((function(e){console.log(e,111),n.PdfFiel=e.com_info.rule,n.matchContent=e.content}))},goSignup:function(t){console.log(t),e.navigateTo({url:"signup?detail="+JSON.stringify(t)})},showTeamList:function(e){this.teamInfo.group_id=e,this.teamListShow=!0},getCode:function(){var t=this;if(!this.teamInfo.phone)return e.$u.toast("请输入手机号");if(!/^(13[0-9]|14[0-9]|15[0-9]|16[0-9]|17[0-9]|18[0-9]|19[0-9])\d{8}$/.test(this.teamInfo.phone))return e.$u.toast("手机号格式错误");var n=this;n.teamTime=120,n.teamTimer=setInterval((function(){n.teamTime--,console.log(n.teamTime),n.teamTime<=0&&clearInterval(n.teamTimer)}),1e3);var o=this.teamInfo.phone,u=this.teamInfo.group_id;console.log(o,u),(0,i.getTeamListCode)({phone_number:o,group_id:u}).then((function(e){console.log(e),t.teamSub=!1}))},subTeamInfo:function(){var t=this;if(!this.teamInfo.phone)return e.$u.toast("请输入手机号");if(!this.teamInfo.code)return e.$u.toast("请输入验证码");this.teamSub=!0;var n=this.matchList.id;this.teamInfo.com_id=n,(0,i.getPlatoonInfo)(this.teamInfo).then((function(n){e.setStorageSync("detailArr",JSON.stringify(n)),t.teamSub=!1,t.teamListShow=!1,t.teamInfo.phone="",t.teamInfo.code="",e.navigateTo({url:"/pages/match/teamForm"})}))},appref:function(){var t=this;e.showModal({title:"",content:"确定申请执裁吗？",success:function(n){if(console.log(n),n.confirm){var o={com_id:t.showId};(0,i.apply_ref)(o).then((function(t){e.showToast({title:"申请成功",icon:"none"})}))}else n.cancel&&console.log("用户点击取消")}})}}};t.default=u}).call(this,n("543d").default)}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/notice-create-component",{"pages/match/components/notice-create-component":function(e,t,n){n("543d").createComponent(n("7829"))}},[["pages/match/components/notice-create-component"]]]); 
 			}); 	require("pages/match/components/notice.js");
 		__wxRoute = 'pages/match/components/notstart';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/notstart.js';	define("pages/match/components/notstart.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/notstart"],{"0eb3":function(n,o,t){},"4f78":function(n,o,t){var e=t("0eb3");t.n(e).a},"5d61":function(n,o,t){var e=t("4ea4");Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var c=t("dc49"),i={mixins:[e(t("1c20")).default],components:{battle:function(){t.e("pages/match/components/battle").then(function(){return resolve(t("b272"))}.bind(null,t)).catch(t.oe)}},name:"over",props:{comId:Number},data:function(){return{upOption:{isLock:!1,auto:!1,page:{num:0,size:10},noMoreSize:5,textNoMore:"没有更多了",empty:{tip:"~暂无数据~"}},pickshow:!1,columns:[],group:[],nameId:0,value:"",groupId:"",page:0,matchs:[],pickervalue:"",pageshow:!1}},mounted:function(){this.searchList()},methods:{upCallback:function(n){var o=this,t={com_id:this.comId,status:0,group_id:this.groupId,match_date:this.pickervalue,search:this.value,page:n.num,openid:""};(0,c.no_ongoing_match)(t).then((function(t){var e=t,c=e.length;1==n.num&&(o.matchs=[]),o.matchs=o.matchs.concat(e),o.mescroll.endBySize(c)})).catch((function(n){o.mescroll.endErr()}))},pshow:function(){this.pickshow=!0},confirm:function(n){this.no_ongoing_match(1)},pickerconfirm:function(n){this.pickervalue=n.value[0],this.no_ongoing_match(1),this.pickshow=!1},groupName:function(n,o){this.groupId=o.group_id,this.nameId=n,this.no_ongoing_match(1)},searchList:function(){var n=this;(0,c.search_list)({com_id:this.comId}).then((function(o){n.group=o.group,n.groupId=o.group[0].group_id,n.columns=[o.match_date.split(",")],n.pickervalue=o.now_time,n.no_ongoing_match()}))},no_ongoing_match:function(n){var o=this;console.log(this.groupId);var t={com_id:this.comId,status:0,group_id:this.groupId,match_date:this.pickervalue,search:this.value,page:n,openid:""};(0,c.no_ongoing_match)(t).then((function(t){0!=t.length?(console.log(t),o.pageshow=!1,1==n?o.matchs=t:(o.matchs=o.matchs.concat(t),o.mescroll.endBySize(curPageLen,totalSize))):o.pageshow=!0})).catch((function(n){o.mescroll.endErr()}))}}};o.default=i},"9f22":function(n,o,t){t.r(o);var e=t("bfdb"),c=t("e04b");for(var i in c)["default"].indexOf(i)<0&&function(n){t.d(o,n,(function(){return c[n]}))}(i);t("4f78");var u=t("f0c5"),a=Object(u.a)(c.default,e.b,e.c,!1,null,"cec36cde",null,!1,e.a,void 0);o.default=a.exports},bfdb:function(n,o,t){t.d(o,"b",(function(){return c})),t.d(o,"c",(function(){return i})),t.d(o,"a",(function(){return e}));var e={mescrollUni:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(t.bind(null,"e395"))},"u-Input":function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u--input/u--input")]).then(t.bind(null,"c42f"))},uPicker:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-picker/u-picker")]).then(t.bind(null,"b6e2"))}},c=function(){var n=this,o=(n.$createElement,n._self._c,n.pageshow?null:n.__map(n.matchs,(function(o,t){var e=n.__get_orig(o),c=String(o.site).indexOf(",");return{$orig:e,g0:c,g1:-1!=c?o.site.split(","):null}})));n._isMounted||(n.e0=function(o){n.pickshow=!1},n.e1=function(o){n.pickshow=!1}),n.$mp.data=Object.assign({},{$root:{l0:o}})},i=[]},e04b:function(n,o,t){t.r(o);var e=t("5d61"),c=t.n(e);for(var i in e)["default"].indexOf(i)<0&&function(n){t.d(o,n,(function(){return e[n]}))}(i);o.default=c.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/notstart-create-component",{"pages/match/components/notstart-create-component":function(n,o,t){t("543d").createComponent(t("9f22"))}},[["pages/match/components/notstart-create-component"]]]); 
 			}); 	require("pages/match/components/notstart.js");
 		__wxRoute = 'pages/match/components/over';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/over.js';	define("pages/match/components/over.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/over"],{"2fcd":function(n,e,o){o.r(e);var t=o("75a4"),c=o("5ec0");for(var i in c)["default"].indexOf(i)<0&&function(n){o.d(e,n,(function(){return c[n]}))}(i);o("31c7");var a=o("f0c5"),u=Object(a.a)(c.default,t.b,t.c,!1,null,"1242e8a1",null,!1,t.a,void 0);e.default=u.exports},"31c7":function(n,e,o){var t=o("a621");o.n(t).a},"5ec0":function(n,e,o){o.r(e);var t=o("6f4b"),c=o.n(t);for(var i in t)["default"].indexOf(i)<0&&function(n){o.d(e,n,(function(){return t[n]}))}(i);e.default=c.a},"6f4b":function(n,e,o){(function(n){var t=o("4ea4");Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var c=o("dc49"),i={mixins:[t(o("1c20")).default],components:{battle:function(){o.e("pages/match/components/battle").then(function(){return resolve(o("b272"))}.bind(null,o)).catch(o.oe)}},name:"over",props:{comId:Number},data:function(){return{upOption:{onScroll:!0,isLock:!1,auto:!1,page:{num:1,size:10},noMoreSize:5,textNoMore:"没有更多了",empty:{tip:"~暂无数据~",icon:"http://cdn.uviewui.com/uview/empty/order.png"}},pickshow:!1,columns:[],group:[],nameId:0,value:"",groupId:"",page:0,matchs:[],pickervalue:"",pageshow:!1}},mounted:function(){this.searchList()},methods:{downCallback:function(){mescroll.endSuccess()},getCheckTable:function(n){console.log(111);var e={group_id:n};(0,c.get_check_table)(e).then((function(n){console.log(n)}))},upCallback:function(n){var e=this,o={com_id:this.comId,status:3,group_id:this.groupId,match_date:this.pickervalue,search:this.value,page:n.num,openid:""};(0,c.no_ongoing_match)(o).then((function(o){var t=o,c=t.length;1==n.num&&(e.matchs=[]),e.matchs=e.matchs.concat(t),e.mescroll.endBySize(c)})).catch((function(n){e.mescroll.endErr()}))},end:function(e){console.log(e),n.navigateTo({url:"/pages/match/have?query="+JSON.stringify(e)})},pshow:function(){this.pickshow=!0},confirm:function(n){this.no_ongoing_match()},pickerconfirm:function(n){this.pickervalue=n.value[0],this.no_ongoing_match(),this.pickshow=!1},groupName:function(n,e){this.groupId=e.group_id,this.nameId=n,this.no_ongoing_match()},searchList:function(){var n=this;(0,c.search_list)({com_id:this.comId}).then((function(e){n.group=e.group,n.groupId=e.group[0].group_id,n.columns=[e.match_date.split(",")],n.pickervalue=e.now_time,n.no_ongoing_match(),console.log(333),n.getCheckTable(n.groupId)}))},no_ongoing_match:function(n){var e=this,o={com_id:this.comId,status:3,group_id:this.groupId,match_date:this.pickervalue,search:this.value,page:n,openid:""};(0,c.no_ongoing_match)(o).then((function(o){0!=o.length?(e.pageshow=!1,e.matchs=o,1==n.num&&(e.dataList=[]),e.matchs=e.matchs.concat(e.matchs),e.mescroll.endBySize(curPageLen,totalSize)):e.pageshow=!0})).catch((function(n){e.mescroll.endErr()}))}}};e.default=i}).call(this,o("543d").default)},"75a4":function(n,e,o){o.d(e,"b",(function(){return c})),o.d(e,"c",(function(){return i})),o.d(e,"a",(function(){return t}));var t={mescrollUni:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(o.bind(null,"e395"))},"u-Input":function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u--input/u--input")]).then(o.bind(null,"c42f"))},uPicker:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-picker/u-picker")]).then(o.bind(null,"b6e2"))}},c=function(){var n=this,e=(n.$createElement,n._self._c,n.pageshow?null:n.__map(n.matchs,(function(e,o){var t=n.__get_orig(e),c=String(e.site).indexOf(",");return{$orig:t,g0:c,g1:-1!=c?e.site.split(","):null,g2:null!=e.game_time?String(e.game_time).slice(0,5):null}})));n._isMounted||(n.e0=function(e){n.pickshow=!1},n.e1=function(e){n.pickshow=!1}),n.$mp.data=Object.assign({},{$root:{l0:e}})},i=[]},a621:function(n,e,o){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/over-create-component",{"pages/match/components/over-create-component":function(n,e,o){o("543d").createComponent(o("2fcd"))}},[["pages/match/components/over-create-component"]]]); 
 			}); 	require("pages/match/components/over.js");
 		__wxRoute = 'pages/match/components/roundForm';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/roundForm.js';	define("pages/match/components/roundForm.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/roundForm"],{"9b73":function(e,n,t){t.r(n);var r=t("d9670"),i=t("b9d4");for(var a in i)["default"].indexOf(a)<0&&function(e){t.d(n,e,(function(){return i[e]}))}(a);t("b3fe");var o=t("f0c5"),_=Object(o.a)(i.default,r.b,r.c,!1,null,"bc872704",null,!1,r.a,void 0);n.default=_.exports},b1ad:function(e,n,t){(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var t={name:"from",data:function(){return{height:[],isLoadMore:!1,loading:!1,finished:!1}},props:{form:{type:Array},roundList:{type:Array},system_type:{type:Number},source:{type:String,default:""}},computed:{lineStyle:function(){return{width:100*Math.sqrt(Math.pow(.64,2)+Math.pow(1.32,2))+"rpx",transform:"rotate(25deg) translateY(-50%)"}},system_type_name:function(){var e="";switch(this.system_type){case 1:e="胜率-全组";break;case 2:e="胜率-相关联";break;case 3:e="净胜-全组";break;case 4:e="净胜-相关联"}return e}},watch:{form:function(e){var n=this;this.$nextTick((function(){console.log(e);var t=[];n.height=[];for(var r=0,i=0;i<n.form.length;i++){var a=n.form[i].list.length;n.height[i]=t.slice(r,r+a),r+=a}}))}},mounted:function(){},methods:{goPlayerInfo:function(n){console.log(n);var t={id:n.user_id,user_name:n.user_name},r="/pages/match/player";"match"===this.source&&(r="/pages/match/playinfo"),e.navigateTo({url:r+"?query="+JSON.stringify(t)})},handleScroll:function(e){var n=e.target.scrollTop,t=e.target.clientHeight,r=e.target.scrollHeight,i=Math.floor(.76*document.documentElement.clientHeight);n>0&&t>=i&&n+t==r&&this.$emit("loadmore")},getShow:function(e){for(var n=!1,t=0;t<this.form[e].list.length;t++){var r=this.form[e].list[t];if(null!=r.plate_rate||null!=r.round_rate||null!=r.score_rate){n=!0;break}n=!1}return n},getWidth:function(e){for(var n={},t=0;t<this.form.length;t++)if(e==t)for(var r=0;r<this.form[t].list.length;r++){if(null!=this.form[t].list[r].plate_rate||null!=this.form[t].list[r].round_rate||null!=this.form[t].list[r].score_rate){n={width:100*(1.07*this.form[e].list.length+6.04)+"rpx"};break}n={width:100*(1.07*this.form[e].list.length+3.55)+"rpx"}}return n},handlerScroll:function(){this.$emit("loadmore")}}};n.default=t}).call(this,t("543d").default)},b3fe:function(e,n,t){var r=t("c974");t.n(r).a},b9d4:function(e,n,t){t.r(n);var r=t("b1ad"),i=t.n(r);for(var a in r)["default"].indexOf(a)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(a);n.default=i.a},c974:function(e,n,t){},d9670:function(e,n,t){t.d(n,"b",(function(){return r})),t.d(n,"c",(function(){return i})),t.d(n,"a",(function(){}));var r=function(){var e=this,n=(e.$createElement,e._self._c,e.__map(e.form,(function(n,t){return{$orig:e.__get_orig(n),l0:e.__map(n.list,(function(n,r){return{$orig:e.__get_orig(n),m0:0==r&&e.getShow(t)}})),m1:3!=e.system_type&&4!=e.system_type?e.getShow(t):null,m2:3==e.system_type||4==e.system_type?e.getShow(t):null,l7:e.__map(n.list,(function(t,r){var i=e.__get_orig(t),a=!t.team_name&&t.user_name.length<3,o=!t.team_name&&t.user_name.length>5,_=!t.team_name&&t.user_name.length>10,s=!t.team_name&&t.user_name.length>15,l=!t.team_name&&t.user_name.length>20,g=t.team_name&&t.p_arr&&t.p_arr[0]&&t.p_arr[0].team_score_a&&t.p_arr[0].team_score_a.length<5,c=t.team_name&&t.p_arr&&t.p_arr[0]&&t.p_arr[0].team_score_a&&t.p_arr[0].team_score_a.length>=5,u=2==t.type&&0!=t.p_arr.length,m=e.__map(n.list,(function(n,i){return{$orig:e.__get_orig(n),l5:i!==r?e.__map(n.p_arr,(function(r,i){return{$orig:e.__get_orig(r),g8:t.sign_id!=r.sign_id_a||n.sign_id!=r.sign_id_b||r.team_score_a?null:r.score.length,l1:t.sign_id==r.sign_id_a&&n.sign_id==r.sign_id_b?e.__map(r.score,(function(n,t){return{$orig:e.__get_orig(n),g9:r.team_score_a&&r.team_score_a.length>0}})):null,l2:t.sign_id==r.sign_id_a&&n.sign_id==r.sign_id_b?e.__map(r.team_score_a,(function(n,t){return{$orig:e.__get_orig(n),g10:r.team_score_a&&r.team_score_a[0].length>1}})):null,g11:t.sign_id==r.sign_id_a&&n.sign_id==r.sign_id_b||t.sign_id!=r.sign_id_b||n.sign_id!=r.sign_id_a||r.team_score_b?null:r.score.length,l3:t.sign_id==r.sign_id_a&&n.sign_id==r.sign_id_b||t.sign_id!=r.sign_id_b||n.sign_id!=r.sign_id_a?null:e.__map(r.scores,(function(n,t){return{$orig:e.__get_orig(n),g12:r.team_score_b&&r.team_score_b.length>0}})),l4:t.sign_id==r.sign_id_a&&n.sign_id==r.sign_id_b||t.sign_id!=r.sign_id_b||n.sign_id!=r.sign_id_a?null:e.__map(r.team_score_b,(function(n,t){return{$orig:e.__get_orig(n),g13:r.team_score_b&&r.team_score_b[0]&&r.team_score_b[0].length>1}}))}})):null}})),d=2==t.type&&0!=t.p_arr.length,f=null!=t.rank_one&&t.rank_one?t.rank_one.length:null;return{$orig:i,g0:a,g1:o,g2:_,g3:s,g4:l,g5:g,g6:c,g7:u,l6:m,g14:d,g15:f,g16:null!=t.rank_one&&t.rank_one&&f>1?t.rank_one.replace(/\D/gi,""):null}}))}})));e.$mp.data=Object.assign({},{$root:{l8:n}})},i=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/roundForm-create-component",{"pages/match/components/roundForm-create-component":function(e,n,t){t("543d").createComponent(t("9b73"))}},[["pages/match/components/roundForm-create-component"]]]); 
 			}); 	require("pages/match/components/roundForm.js");
 		__wxRoute = 'pages/match/components/roundNumber';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/roundNumber.js';	define("pages/match/components/roundNumber.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/roundNumber"],{1659:function(e,n,l){var t=l("92f1");l.n(t).a},"4ac5":function(e,n,l){l.r(n);var t=l("63f3"),a=l("b29c");for(var _ in a)["default"].indexOf(_)<0&&function(e){l.d(n,e,(function(){return a[e]}))}(_);l("1659");var u=l("f0c5"),s=Object(u.a)(a.default,t.b,t.c,!1,null,"702b72ea",null,!1,t.a,void 0);n.default=s.exports},"63f3":function(e,n,l){l.d(n,"b",(function(){return t})),l.d(n,"c",(function(){return a})),l.d(n,"a",(function(){}));var t=function(){var e=this,n=(e.$createElement,e._self._c,6==e.types?e.__map(e.match,(function(n,l){var t=e.__get_orig(n),a=n.site!=n.user_name?n.site.split(",").length:null,_=n.site!=n.user_name&&a>1?n.site.split(","):null,u=n.site!=n.user_name&&a>1?n.site.split(","):null,s=n.site!=n.user_name&&a>1?n.site.split(",").length:null,i=null==n.team_name?n.user_name.split(",").length:null;return{$orig:t,g0:a,g1:_,g2:u,g3:s,g4:i,g5:null==n.team_name&&i>1?n.user_name.split(","):null,g6:null==n.team_name&&i>1?n.user_name.split(","):null,g7:null==n.team_name&&i>1?n.user_name.split(",").length:null,g8:null!=n.team_name||i>1?null:n.user_name.replace(/,/g,"/"),g9:2==n.status?n.score_num.split(":"):null}})):null),l=3==e.types?e.__map(e.match,(function(n,l){var t=e.__get_orig(n),a=0!==e.isno&&e.roundObj.showIndex&&e.roundObj.showIndex==e.roundList.length-1,_=n.site_a!=n.name_a?n.site_a.split(",").length:null,u=n.site_a!=n.name_a&&_>1?n.site_a.split(","):null,s=n.site_a!=n.name_a&&_>1?n.site_a.split(","):null,i=n.site_a!=n.name_a&&_>1?n.site_a.split(",").length:null,m=null==n.team_name_a?n.name_a.split(",").length:null,g=null==n.team_name_a&&m>1?n.name_a.split(","):null,r=null==n.team_name_a&&m>1?n.name_a.split(","):null,p=null==n.team_name_a&&m>1?n.name_a.split(",").length:null,o=null!=n.team_name_a||m>1?null:n.name_a.replace(/,/g,"/"),b=2==n.status?n.score_num.split(":"):null,c=n.site_b!=n.name_b?n.site_b.split(",").length:null,h=n.site_b!=n.name_b&&c>1?n.site_b.split(","):null,f=n.site_b!=n.name_b&&c>1?n.site_b.split(","):null,d=n.site_b!=n.name_b&&c>1?n.site_b.split(",").length:null,v=null==n.team_name_b?n.name_b.split(",").length:null;return{$orig:t,g10:a,g11:_,g12:u,g13:s,g14:i,g15:m,g16:g,g17:r,g18:p,g19:o,g20:b,g21:c,g22:h,g23:f,g24:d,g25:v,g26:null==n.team_name_b&&v>1?n.name_b.split(","):null,g27:null==n.team_name_b&&v>1?n.name_b.split(","):null,g28:null==n.team_name_b&&v>1?n.name_b.split(",").length:null,g29:null!=n.team_name_b||v>1?null:n.name_b.replace(/,/g,"/"),g30:2==n.status?n.score_num.split(":"):null}})):null,t=2==e.types||1==e.types||4==e.types?e.__map(e.match,(function(n,l){var t=e.__get_orig(n),a=0!==e.isno&&1==e.types&&e.roundObj.showIndex==e.roundList.length-1,_=n.site_a!=n.name_a?n.site_a.split(",").length:null,u=n.site_a!=n.name_a&&_>1?n.site_a.split(","):null,s=n.site_a!=n.name_a&&_>1?n.site_a.split(","):null,i=n.site_a!=n.name_a&&_>1?n.site_a.split(",").length:null,m=null==n.team_name_a?n.name_a.split(",").length:null,g=null==n.team_name_a&&m>1?n.name_a.split(","):null,r=null==n.team_name_a&&m>1?n.name_a.split(","):null,p=null==n.team_name_a&&m>1?n.name_a.split(",").length:null,o=null!=n.team_name_a||m>1?null:n.name_a.replace(/,/g,"/"),b=2==n.status?n.score_num.split(":"):null,c=n.site_b!=n.name_b?n.site_b.split(",").length:null,h=n.site_b!=n.name_b&&c>1?n.site_b.split(","):null,f=n.site_b!=n.name_b&&c>1?n.site_b.split(","):null,d=n.site_b!=n.name_b&&c>1?n.site_b.split(",").length:null,v=null==n.team_name_b?n.name_b.split(",").length:null;return{$orig:t,g31:a,g32:_,g33:u,g34:s,g35:i,g36:m,g37:g,g38:r,g39:p,g40:o,g41:b,g42:c,g43:h,g44:f,g45:d,g46:v,g47:null==n.team_name_b&&v>1?n.name_b.split(","):null,g48:null==n.team_name_b&&v>1?n.name_b.split(","):null,g49:null==n.team_name_b&&v>1?n.name_b.split(",").length:null,g50:null!=n.team_name_b||v>1?null:n.name_b.replace(/,/g,"/"),g51:2==n.status?n.score_num.split(":"):null}})):null,a=5==e.types?e.__map(e.match,(function(n,l){return{$orig:e.__get_orig(n),l4:e.__map(n,(function(n,l){return{$orig:e.__get_orig(n),l3:e.__map(n,(function(n,l){var t=e.__get_orig(n),a=n.site_a!=n.name_a?n.site_a.split(",").length:null,_=n.site_a!=n.name_a&&a>1?n.site_a.split(","):null,u=n.site_a!=n.name_a&&a>1?n.site_a.split(","):null,s=n.site_a!=n.name_a&&a>1?n.site_a.split(",").length:null,i=null==n.team_name_a?n.name_a.split(",").length:null,m=null==n.team_name_a&&i>1?n.name_a.split(","):null,g=null==n.team_name_a&&i>1?n.name_a.split(","):null,r=null==n.team_name_a&&i>1?n.name_a.split(",").length:null,p=null!=n.team_name_a||i>1?null:n.name_a.replace(/,/g,"/"),o=2==n.status?n.score_num.split(":"):null,b=n.site_b!=n.name_b?n.site_b.split(",").length:null,c=n.site_b!=n.name_b&&b>1?n.site_b.split(","):null,h=n.site_b!=n.name_b&&b>1?n.site_b.split(","):null,f=n.site_b!=n.name_b&&b>1?n.site_b.split(",").length:null,d=null==n.team_name_b?n.name_b.split(",").length:null;return{$orig:t,g52:a,g53:_,g54:u,g55:s,g56:i,g57:m,g58:g,g59:r,g60:p,g61:o,g62:b,g63:c,g64:h,g65:f,g66:d,g67:null==n.team_name_b&&d>1?n.name_b.split(","):null,g68:null==n.team_name_b&&d>1?n.name_b.split(","):null,g69:null==n.team_name_b&&d>1?n.name_b.split(",").length:null,g70:null!=n.team_name_b||d>1?null:n.name_b.replace(/,/g,"/"),g71:2==n.status?n.score_num.split(":"):null}}))}}))}})):null;e.$mp.data=Object.assign({},{$root:{l0:n,l1:l,l2:t,l5:a}})},a=[]},"92f1":function(e,n,l){},"9ee2":function(e,n,l){(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var l={name:"battle",data:function(){return{ballSite:0,battleList:[],coperoundObj:{}}},props:{roundNum:Number,match:Array,keys:Array,types:Number,roundObj:{type:Object,default:{}},source:{type:String,default:""},isno:Number,roundList:Array},mounted:function(){},methods:{goPlayerInfo:function(n,l){var t="",a="";if(1==l?(t=n.name_a,a=n.user_id_a):2==l?(t=n.name_b,a=n.user_id_b):(t=n.user_name,a=n.user_id),console.log(t,a),"轮空"===t)return!1;var _={id:a,user_name:t},u="/pages/match/player";"match"===this.source&&(u="/pages/match/playinfo"),e.navigateTo({url:u+"?query="+JSON.stringify(_)})}}};n.default=l}).call(this,l("543d").default)},b29c:function(e,n,l){l.r(n);var t=l("9ee2"),a=l.n(t);for(var _ in t)["default"].indexOf(_)<0&&function(e){l.d(n,e,(function(){return t[e]}))}(_);n.default=a.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/roundNumber-create-component",{"pages/match/components/roundNumber-create-component":function(e,n,l){l("543d").createComponent(l("4ac5"))}},[["pages/match/components/roundNumber-create-component"]]]); 
 			}); 	require("pages/match/components/roundNumber.js");
 		__wxRoute = 'pages/match/components/roundswiper';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/roundswiper.js';	define("pages/match/components/roundswiper.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/roundswiper"],{"1a45":function(e,n,t){t.r(n);var o=t("8ec0"),a=t("20a9");for(var s in a)["default"].indexOf(s)<0&&function(e){t.d(n,e,(function(){return a[e]}))}(s);t("7b5a");var i=t("f0c5"),d=Object(i.a)(a.default,o.b,o.c,!1,null,"7ac23ffc",null,!1,o.a,void 0);n.default=d.exports},"20a9":function(e,n,t){t.r(n);var o=t("f6aa"),a=t.n(o);for(var s in o)["default"].indexOf(s)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(s);n.default=a.a},"70c8":function(e,n,t){},"7b5a":function(e,n,t){var o=t("70c8");t.n(o).a},"8ec0":function(e,n,t){t.d(n,"b",(function(){return o})),t.d(n,"c",(function(){return a})),t.d(n,"a",(function(){}));var o=function(){this.$createElement;var e=(this._self._c,5!=this.types&&5!=this.types?this.roundList.length:null);this.$mp.data=Object.assign({},{$root:{g0:e}})},a=[]},f6aa:function(e,n,t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o={props:{roundList:Array,types:Number,roundSwiperIndex:Number},data:function(){return{showIndex:0,oldIndex:0,showOld:!1,toLeft:!1,areaSelected:"请选择区"}},computed:{},watch:{roundList:{deep:!0,immediate:!0,handler:function(e,n){this.oldIndex=0,this.showIndex=0}},roundSwiperIndex:{deep:!0,immediate:!0,handler:function(e,n){this.oldIndex=0,this.showIndex=0}}},methods:{changeRound:function(e){this.oldIndex=this.showIndex;var n=this.showIndex,t=this.roundList.length-1;if(!(0==n&&-1==e||n==t&&1==e)){this.showIndex+=e,this.toLeft=!(e>0);var o={showIndex:this.showIndex,round:this.roundList[this.showIndex]};this.areaSelected=this.roundList[this.showIndex],this.$emit("roundNum",o)}},changeSelect:function(){var e={showIndex:parseInt(this.areaSelected)-1,round:this.areaSelected};this.$emit("roundNum",e)}}};n.default=o}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/roundswiper-create-component",{"pages/match/components/roundswiper-create-component":function(e,n,t){t("543d").createComponent(t("1a45"))}},[["pages/match/components/roundswiper-create-component"]]]); 
 			}); 	require("pages/match/components/roundswiper.js");
 		__wxRoute = 'pages/match/components/score';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/score.js';	define("pages/match/components/score.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/score"],{"0ddb":function(n,t,e){e.d(t,"b",(function(){return r})),e.d(t,"c",(function(){return i})),e.d(t,"a",(function(){return o}));var o={mescrollUni:function(){return Promise.all([e.e("common/vendor"),e.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(e.bind(null,"e395"))}},r=function(){var n=this,t=(n.$createElement,n._self._c,5!=n.type?0!=n.rangForm.length&&0!=n.rangForm[0].series_all:null),e=5!=n.type?0!=n.rangForm.length&&0!=n.rangForm[0].series_all:null,o=5!=n.type?0!=n.rangForm.length&&0!=n.rangForm[0].series_all:null,r=5!=n.type?n.__map(n.rangForm,(function(t,e){return{$orig:n.__get_orig(t),f0:n._f("Company")(t)}})):null;n.$mp.data=Object.assign({},{$root:{g0:t,g1:e,g2:o,l0:r}})},i=[]},"0edf":function(n,t,e){},"41c0":function(n,t,e){e.r(t);var o=e("0ddb"),r=e("c120");for(var i in r)["default"].indexOf(i)<0&&function(n){e.d(t,n,(function(){return r[n]}))}(i);e("f2e0");var a=e("f0c5"),s=Object(a.a)(r.default,o.b,o.c,!1,null,"60665764",null,!1,o.a,void 0);t.default=s.exports},c120:function(n,t,e){e.r(t);var o=e("f9b8"),r=e.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){e.d(t,n,(function(){return o[n]}))}(i);t.default=r.a},f2e0:function(n,t,e){var o=e("0edf");e.n(o).a},f9b8:function(n,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=e("dc49"),r={props:{com_id:Number},components:{tabs:function(){e.e("pages/match/components/tabs").then(function(){return resolve(e("a969"))}.bind(null,e)).catch(e.oe)},teamTabs:function(){e.e("pages/match/components/teamTabs").then(function(){return resolve(e("66b2"))}.bind(null,e)).catch(e.oe)}},data:function(){return{isShow:!1,currentid:0,vipres:{data:{vip_price:0},message:""},rules:[],battleList:[],activeTab:1,slide:[],signForm:[],tabList:["最新排名"],rangForm:[],status:[1],roundList:[],group_list:[],keys:[],roundNum:0,type:null,form:[],indexs:"",loop:[],num:0,shows:!0,formshow:!0,group:"",name:"",match_date:"",noDate:!1,offset:0,show:!1,team_id:"",team_platoon:[],team_row:"",ground_name:"",team_field_max:"",page:1,stage:1,get_check_table:null,get_check:!1}},mounted:function(){console.log(this.com_id),this.match_list()},computed:{_letters:function(){for(var n=[],t=[],e=0;e<26;e++)t.push(String.fromCharCode(65+e));for(var o=0;o<25;o++)for(var r=0;r<26;r++)n.push(String.fromCharCode(65+o+1)+String.fromCharCode(65+r));return t.concat(n)}},filters:{Company:function(n){return(n.one_limit?n.one_limit:"")+(n.two_limit?n.two_limit:"")+(n.three_limit?n.three_limit:"")||"无"}},methods:{closepop:function(){this.isShow=!1},match_list:function(){var n=this;console.log(111);var t={com_id:this.com_id};(0,o.search_list)(t).then((function(t){console.log(t),n.slide=t.group,console.log(n.slide),n.type=n.slide[0].com_system,n.pool(t.group[0].group_id)})).catch((function(n){}))},pool:function(n){var t=this,e={com_id:this.com_id,group_id:n};(0,o.list_rank)(e).then((function(n){console.log(n),t.rangForm=n})).catch((function(n){}))},tabsNumChange:function(n){this.activeTab=n,this.defaultId=n},slideNumChange:function(n){this.page=1,this.stage=1,this.form=[],this.num=n.i,this.type=n.type,this.indexs=n.index,this.pool(n.index),this.roundNum=0,this.formshow=!0,3==n.type&&(this.formshow=!1)}}};t.default=r}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/score-create-component",{"pages/match/components/score-create-component":function(n,t,e){e("543d").createComponent(e("41c0"))}},[["pages/match/components/score-create-component"]]]); 
 			}); 	require("pages/match/components/score.js");
 		__wxRoute = 'pages/match/components/signForm';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/signForm.js';	define("pages/match/components/signForm.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/signForm"],{"0958":function(t,e,n){var i=n("a82c");n.n(i).a},"35eb":function(t,e,n){n.d(e,"b",(function(){return s})),n.d(e,"c",(function(){return o})),n.d(e,"a",(function(){return i}));var i={mescrollUni:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(n.bind(null,"e395"))}},s=function(){this.$createElement;this._self._c},o=[]},"3ffe":function(t,e,n){n.r(e);var i=n("813c"),s=n.n(i);for(var o in i)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(o);e.default=s.a},"813c":function(t,e,n){(function(t){var i=n("4ea4");Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var s=i(n("448a")),o=i(n("9523")),r=(n("5f88"),n("dc49"));function h(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,i)}return n}var c={components:{teamTabs:function(){n.e("pages/match/components/teamTabs").then(function(){return resolve(n("66b2"))}.bind(null,n)).catch(n.oe)},roundSwiper:function(){n.e("pages/match/components/roundswiper").then(function(){return resolve(n("1a45"))}.bind(null,n)).catch(n.oe)},matchBattle:function(){Promise.all([n.e("common/vendor"),n.e("pages/match/components/over")]).then(function(){return resolve(n("2fcd"))}.bind(null,n)).catch(n.oe)},roundNumber:function(){n.e("pages/match/components/roundNumber").then(function(){return resolve(n("4ac5"))}.bind(null,n)).catch(n.oe)},roundForm:function(){n.e("pages/match/components/roundForm").then(function(){return resolve(n("9b73"))}.bind(null,n)).catch(n.oe)}},props:{com_id:Number,source:{type:String,default:""}},data:function(){return{mescroll:null,noMoreFlag:!1,downOption:{use:!1,auto:!1},upOption:{use:!0,auto:!1,offset:80},isShowvip:!1,currentid:0,roundSwiperIndex:0,vipres:{data:{vip_price:0},message:""},activeTab:2,battleList:[],signForm:[],websock:null,group:"",name:"",match_date:"",slide:[],roundList:[],group_list:[],keys:[],title:"",roundNum:0,type:null,form:[],indexs:"",loop:[],num:0,shows:!0,formshow:!0,tabList:["进行中","已结束","未开始","签表"],status:[2,3,0,100],offset:0,noDate:!1,ongoingpage:0,ws:null,get_check:!1,get_check_table:null,page:1,stage:1,isShow:!0,showRound:!0,nomore:!1,system_type:"",isno:0,roundObj:{showIndex:0},isMore:!1}},computed:{letter:function(){for(var t=[],e=0;e<25;e++)for(var n=0;n<26;n++)t.push(String.fromCharCode(65+e+1)+String.fromCharCode(65+n));return t},_letters:function(){for(var t=[],e=[],n=0;n<26;n++)e.push(String.fromCharCode(65+n));for(var i=0;i<25;i++)for(var s=0;s<26;s++)t.push(String.fromCharCode(65+i+1)+String.fromCharCode(65+s));return e.concat(t)}},watch:{isShow:function(t){}},mounted:function(){console.log("mounted source",this.source),this.matchList()},methods:{moreBtn:function(){this.page++,this.matchList()},tapcheck:function(){var e=this.get_check_table;/(jpg)|(png)|(jpeg)|(JPG)|(PNG)|(JPEG)$/.test(e)?t.previewImage({urls:this.get_check_table,longPressActions:{success:function(t){},fail:function(t){}}}):(t.showLoading({title:"正在打开",mask:!0}),t.downloadFile({url:this.get_check_table[0],success:function(e){var n=e.tempFilePath;setTimeout((function(){t.hideLoading()}),3e3),t.openDocument({filePath:n,success:function(t){console.log("打开文档成功")}})}}))},closepop:function(){this.isShowvip=!1},getCheckTable:function(t){var e=this,n={group_id:t};(0,r.get_check_table)(n).then((function(t){e.get_check=!0,e.get_check_table=t})).catch((function(t){}))},matchList:function(){var t=this;if(0!=this.com_id){var e={com_id:this.com_id};(0,r.search_list)(e).then((function(e,n,i){t.slide=e.group,t.type=t.type?t.type:e.group[0].com_system,t.indexs=t.indexs?t.indexs:e.group[0].group_id,t.get_check_table||t.getCheckTable(e.group[0].group_id),t.signform1(e.group[0].group_id,t.type),t.system_type=e.group[0].system_type})).catch((function(t){}))}},signform1:function(t,e){if(3==e){this.formshow=!1,this.indexs=this.indexs?this.indexs:t;for(var n=[],i=this.slide[this.num].first_wheel,s=0;s<i;s++)n.push("第"+(s+1)+"轮");n[n.length-2]="半决赛",n[n.length-1]="决赛",this.roundList=n,this.sign_table(1)}if(2==e&&(this.indexs=this.indexs?this.indexs:t,this.roundForms(1,"A"),(n=[])[n.length]="A组",this.roundList=n),1==e){this.indexs=this.indexs?this.indexs:t,this.roundForms(1,"A");var o=[];"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").concat(this.letter),this.slide[this.num].first_num;var r=this.slide[this.num].second_wheel;o.push("第一阶段");for(var h=0;h<r;h++)o.push("第二阶段-第"+(h+1)+"轮");this.roundList=o}if(4==e){this.indexs=this.indexs?this.indexs:t,this.roundForms(1,"A");var c=[];"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").concat(this.letter),this.slide[this.num].first_wheel,this.slide[this.num].second_num,c.push("第一阶段"),c.push("第二阶段"),this.roundList=c}if(5==e){this.formshow=!1;this.indexs=this.indexs?this.indexs:t;for(var u=[],a=this.slide[this.num].first_num,l=(this.slide[this.num].first_wheel,0);l<a;l++)u.push(l+1+"区");this.roundList=u,this.preliminaries(1)}if(6==e){this.formshow=!1;this.indexs=this.indexs?this.indexs:t;for(var d=[],p=this.slide[this.num].first_num,f=this.slide[this.num].first_wheel,m=(this.slide[this.num].second_num,0);m<p;m++)for(var g=0;g<f;g++)d.push(this._letters[m]+"组-第"+(g+1)+"轮");this.roundList=d,this.lifting_loop(1,"A",1)}this.shows=null!=e},childByValue:function(t){this.group=t.group_id,this.name=t.name,this.match_date=t.match_date,this.no_ongoing_match()},slideNumChange:function(t){var e=this;this.roundSwiperIndex=t.i,this.roundObj={showIndex:0},this.isShow=!1,this.$nextTick((function(){e.isShow=!0})),this.page=1,this.stage=1,this.nomore=!1,this.form=[],this.num=t.i,this.system_type=this.slide[t.i].system_type,this.isno=this.slide[t.i].isno,this.type=t.type,this.indexs=t.index,this.signform1(t.index,t.type,!0),this.roundNum=0,this.formshow=!0,3!=t.type&&5!=t.type&&6!=t.type&&4!=t.type&&2!=t.type||(this.formshow=!1),this.getCheckTable(this.indexs)},roundChange:function(t){var e=this;this.roundObj=t,this.isShow=!1,this.showRound=!1,this.$nextTick((function(){e.isShow=!0,e.showRound=!0}));var n=-1==t.round.indexOf("第一阶段")?2:1;this.stage=n,1!==n&&4!=this.type||(this.page=1,this.form=[]),this.roundNum=t.showIndex;var i=t.showIndex,s=[],o=[];for(var r in this.group_list[i])!0===this.group_list[i].hasOwnProperty(r)&&(s.push(r),o.push(this.group_list[i][r]));if(3==this.type){var h=t.showIndex+1;this.sign_table(h),this.formshow=!1,this.signForm=this.group_list}if(1==this.type){this.page=1;var c=2==n?t.round.slice(-2,-1):t.round.split("-")[1];1==n&&this.roundForms(n,c),2==n&&this.loop_platoon(n,c)}if(4==this.type){this.page=1;var u=2==n?t.round.slice(-2,-1):t.round.split("-")[1];this.roundForms(n,u)}if(5==this.type){var a=parseInt(t.round);this.preliminaries(a)}if(6==this.type){var l=t.round.split("-"),d=parseInt(l[1].replace(/[^0-9]/gi,"")),p=l[0].substr(0,l[0].length-1);this.lifting_loop(1,p,d)}},roundForms:function(t,e){var n=this,i={};i.page=this.page;var c=function(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?h(Object(n),!0).forEach((function(e){(0,o.default)(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):h(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}({com_id:this.com_id,group_id:this.indexs,stage:t,second_order:e},i);(0,r.loop_table)(c).then((function(t){console.log(t),0==t.length?n.isMore=!1:n.isMore=!0,n.roundNum>=n.slide[n.num].first_num?n.formshow=!1:(n.formshow=!0,1!==n.page?(n.form=[].concat((0,s.default)(n.form),(0,s.default)(t)),t.length<8&&(1==n.type?n.mescroll.endUpScroll(!0):n.mescroll.endErr())):(n.form=t,t.length<8&&(1==n.type?n.mescroll.endUpScroll(!0):n.mescroll.endErr())))})).catch((function(t){}))},loop_platoon:function(t,e){var n=this,i={com_id:this.com_id,group_id:this.indexs,stage:t,second_order:e};(0,r.loop_platoon)(i).then((function(t){n.isMore=!1,n.signForm=t,console.log(n.signForm),n.mescroll.endUpScroll(!0)})).catch((function(t){}))},sign_table:function(t){var e=this,n={group_id:this.indexs,wheel:t};(0,r.sign_table)(n).then((function(t){e.signForm=t})).catch((function(t){}))},preliminaries:function(t){var e=this,n={group_id:this.indexs,area:t};(0,r.primary_table)(n).then((function(t){e.signForm=t})).catch((function(t){}))},lifting_loop:function(t,e,n){var i=this,s={group_id:this.indexs,stage:t,second_order:e,wheel:n};(0,r.lifting_loop)(s).then((function(t){i.signForm=t,console.log(i.signForm)})).catch((function(t){}))}}};e.default=c}).call(this,n("543d").default)},"8cf0":function(t,e,n){n.r(e);var i=n("35eb"),s=n("3ffe");for(var o in s)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return s[t]}))}(o);n("0958");var r=n("f0c5"),h=Object(r.a)(s.default,i.b,i.c,!1,null,"3c5221b4",null,!1,i.a,void 0);e.default=h.exports},a82c:function(t,e,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/signForm-create-component",{"pages/match/components/signForm-create-component":function(t,e,n){n("543d").createComponent(n("8cf0"))}},[["pages/match/components/signForm-create-component"]]]); 
 			}); 	require("pages/match/components/signForm.js");
 		__wxRoute = 'pages/match/components/signup-form';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/signup-form.js';	define("pages/match/components/signup-form.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/signup-form"],{4626:function(e,n,o){o.r(n);var t=o("f494"),r=o.n(t);for(var u in t)["default"].indexOf(u)<0&&function(e){o.d(n,e,(function(){return t[e]}))}(u);n.default=r.a},ab63:function(e,n,o){var t=o("ba45");o.n(t).a},ba45:function(e,n,o){},bf61:function(e,n,o){o.d(n,"b",(function(){return r})),o.d(n,"c",(function(){return u})),o.d(n,"a",(function(){return t}));var t={"u-Form":function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u--form/u--form")]).then(o.bind(null,"e44d"))},uFormItem:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-form-item/u-form-item")]).then(o.bind(null,"9328"))},"u-Input":function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u--input/u--input")]).then(o.bind(null,"c42f"))},uRadioGroup:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-radio-group/u-radio-group")]).then(o.bind(null,"f971"))},uRadio:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-radio/u-radio")]).then(o.bind(null,"fcb9"))},uUpload:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-upload/u-upload")]).then(o.bind(null,"4f1f"))}},r=function(){this.$createElement;this._self._c},u=[]},e412:function(e,n,o){o.r(n);var t=o("bf61"),r=o("4626");for(var u in r)["default"].indexOf(u)<0&&function(e){o.d(n,e,(function(){return r[e]}))}(u);o("ab63");var i=o("f0c5"),s=Object(i.a)(r.default,t.b,t.c,!1,null,"7ad6d341",null,!1,t.a,void 0);n.default=s.exports},f494:function(e,n,o){(function(e){var t=o("4ea4");Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var r=t(o("2eee")),u=t(o("c973")),i=t(o("9523")),s=o("26cb");function a(e,n){var o=Object.keys(e);if(Object.getOwnPropertySymbols){var t=Object.getOwnPropertySymbols(e);n&&(t=t.filter((function(n){return Object.getOwnPropertyDescriptor(e,n).enumerable}))),o.push.apply(o,t)}return o}function c(e){for(var n=1;n<arguments.length;n++){var o=null!=arguments[n]?arguments[n]:{};n%2?a(Object(o),!0).forEach((function(n){(0,i.default)(e,n,o[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(o)):a(Object(o)).forEach((function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(o,n))}))}return e}var l={name:"signup-form",props:{group_type:{type:String},group:{type:String},formRef:{type:String},formLabel:{type:Array},Findex:{type:Number},formtBoool:{type:Boolean},newForm:{type:Array}},computed:c({},(0,s.mapGetters)(["token","userInfo"])),watch:{form:{handler:function(e){console.log(e,55);var n=[],o=[];for(var t in e)t.includes("input")&&n.push(e[t]),t.includes("image")&&o.push(e[t]);console.log(n),e.customize=n.join(","),e.img_list=o.join(","),e.province="",e.regist_num="",this.$emit("handleFormChange",e)}},user_name:function(n,o){console.log(n,o),e.setStorageSync("user_name",n)},user_id_card:function(n,o){console.log(n,o),e.setStorageSync("user_id_card",n)},user_phone:function(n,o){console.log(n,o),e.setStorageSync("user_phone",n)}},data:function(){return{fileList1:[],typesex:2,customize:"",form:{},user_phone:"",user_id_card:"",user_name:""}},mounted:function(){console.log(this.formLabel),console.log(this.userInfo),console.log(this.newForm),console.log(this.form),this.userInfo.phone&&(this.user_phone=this.userInfo.phone),this.userInfo.id_card&&(this.user_id_card=this.userInfo.id_card),this.userInfo.name&&(this.user_name=this.userInfo.name)},methods:{handleSexChange:function(n,o){if(this.typesex=o,this.group_type.includes("女"))return 0==o?e.$u.toast("该比赛仅限女性运动员参加"):this.form[n]=1;this.form[n]=o},uploadFilePromise:function(n,o,t){var r=this;return console.log(n,o,t),new Promise((function(u,i){e.uploadFile({url:e.$u.http.config.baseURL+"/mobile/v1/event/img",filePath:n,name:"file",formData:{user:"test"},success:function(n){var i=JSON.parse(n.data);if(400==i.code)return e.$u.toast(i.msg);r.$set(r.form,o,JSON.parse(n.data).data),r.form["views"+t]=[{url:JSON.parse(n.data).data}],console.log(r.form,666),setTimeout((function(){u(JSON.parse(n.data).data)}),1e3)}})}))},deletePic:function(e,n,o){this.form["views"+o]=[],this.$set(this.form,n,"")},afterRead:function(e,n,o){var t=this;return(0,u.default)(r.default.mark((function u(){var i,s,a,l,f,m;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:i=[],s=[].concat(e.file),a=i.length,console.log(s,666),s.map((function(e){i.push(c(c({},e),{},{status:"uploading",message:"上传中"}))})),console.log(i,555),l=0;case 7:if(!(l<s.length)){r.next=17;break}return r.next=10,t.uploadFilePromise(s[l].url,n,o);case 10:f=r.sent,m=i[a],i.splice(a,1,Object.assign(m,{status:"success",message:"",url:f})),a++;case 14:l++,r.next=7;break;case 17:case"end":return r.stop()}}),u)})))()}}};n.default=l}).call(this,o("543d").default)}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/signup-form-create-component",{"pages/match/components/signup-form-create-component":function(e,n,o){o("543d").createComponent(o("e412"))}},[["pages/match/components/signup-form-create-component"]]]); 
 			}); 	require("pages/match/components/signup-form.js");
 		__wxRoute = 'pages/match/components/tabs';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/tabs.js';	define("pages/match/components/tabs.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/tabs"],{"0ea8":function(n,t,e){e.d(t,"b",(function(){return a})),e.d(t,"c",(function(){return o})),e.d(t,"a",(function(){}));var a=function(){this.$createElement;this._self._c},o=[]},"5dca":function(n,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var a={name:"tabs",data:function(){return{currentIndex:this.activeTab}},model:{prop:"activeTab",event:"change"},props:{activeTab:Number,tabList:Array,status:Array},methods:{tabChoose:function(n){this.currentIndex=n,this.$emit("change",n)}},computed:{}};t.default=a},6822:function(n,t,e){var a=e("f13d");e.n(a).a},a389:function(n,t,e){e.r(t);var a=e("5dca"),o=e.n(a);for(var c in a)["default"].indexOf(c)<0&&function(n){e.d(t,n,(function(){return a[n]}))}(c);t.default=o.a},a969:function(n,t,e){e.r(t);var a=e("0ea8"),o=e("a389");for(var c in o)["default"].indexOf(c)<0&&function(n){e.d(t,n,(function(){return o[n]}))}(c);e("6822");var r=e("f0c5"),u=Object(r.a)(o.default,a.b,a.c,!1,null,"132fed00",null,!1,a.a,void 0);t.default=u.exports},f13d:function(n,t,e){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/tabs-create-component",{"pages/match/components/tabs-create-component":function(n,t,e){e("543d").createComponent(e("a969"))}},[["pages/match/components/tabs-create-component"]]]); 
 			}); 	require("pages/match/components/tabs.js");
 		__wxRoute = 'pages/match/components/teamTabs';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/teamTabs.js';	define("pages/match/components/teamTabs.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/teamTabs"],{"214f":function(e,n,t){t.d(n,"b",(function(){return o})),t.d(n,"c",(function(){return a})),t.d(n,"a",(function(){}));var o=function(){this.$createElement;this._self._c},a=[]},"66b2":function(e,n,t){t.r(n);var o=t("214f"),a=t("dab7");for(var c in a)["default"].indexOf(c)<0&&function(e){t.d(n,e,(function(){return a[e]}))}(c);t("d905");var u=t("f0c5"),r=Object(u.a)(a.default,o.b,o.c,!1,null,"fbf300ee",null,!1,o.a,void 0);n.default=r.exports},ce64:function(e,n,t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var o={props:{slider:Array,defaultId:Number},data:function(){return{selected:0}},computed:{},mounted:function(){},methods:{handleClick:function(e,n,t){console.log(this.slider,666688),console.log(e,n,t),this.selected=t,this.$emit("change",{index:e,type:n,i:t})}}};n.default=o},d640:function(e,n,t){},d905:function(e,n,t){var o=t("d640");t.n(o).a},dab7:function(e,n,t){t.r(n);var o=t("ce64"),a=t.n(o);for(var c in o)["default"].indexOf(c)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(c);n.default=a.a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/teamTabs-create-component",{"pages/match/components/teamTabs-create-component":function(e,n,t){t("543d").createComponent(t("66b2"))}},[["pages/match/components/teamTabs-create-component"]]]); 
 			}); 	require("pages/match/components/teamTabs.js");
 		__wxRoute = 'pages/match/components/uni-ec-canvas/uni-ec-canvas';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/uni-ec-canvas/uni-ec-canvas.js';	define("pages/match/components/uni-ec-canvas/uni-ec-canvas.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/uni-ec-canvas/uni-ec-canvas"],{"196c7":function(t,e,n){n.r(e);var a=n("89af"),i=n.n(a);for(var c in a)["default"].indexOf(c)<0&&function(t){n.d(e,t,(function(){return a[t]}))}(c);e.default=i.a},"3a92":function(t,e,n){var a=n("99f8");n.n(a).a},"6a8b":function(t,e,n){n.r(e);var a=n("d9f9"),i=n("196c7");for(var c in i)["default"].indexOf(c)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(c);n("3a92");var r=n("f0c5"),o=Object(r.a)(i.default,a.b,a.c,!1,null,null,null,!1,a.a,void 0);e.default=o.exports},"89af":function(t,e,n){(function(t){var a=n("4ea4"),i=n("7037");Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var c,r=a(n("d9a7")),o=function(t,e){if(t&&t.__esModule)return t;if(null===t||"object"!==i(t)&&"function"!=typeof t)return{default:t};var n=function(t){if("function"!=typeof WeakMap)return null;var e=new WeakMap,n=new WeakMap;return function(t){return t?n:e}(t)}(e);if(n&&n.has(t))return n.get(t);var a={},c=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var r in t)if("default"!==r&&Object.prototype.hasOwnProperty.call(t,r)){var o=c?Object.getOwnPropertyDescriptor(t,r):null;o&&(o.get||o.set)?Object.defineProperty(a,r,o):a[r]=t[r]}return a.default=t,n&&n.set(t,a),a}(n("7ccb"));function s(t){for(var e=0;e<t.touches.length;++e){var n=t.touches[e];n.offsetX=n.x,n.offsetY=n.y}return t}var u={props:{canvasId:{type:String,default:function(){return"ec-canvas"}},ec:{type:Object},forceUseOldCanvas:{type:Boolean,value:!1}},data:function(){return{$curChart:{},toHandleList:[],isUseNewCanvas:!0}},watch:{"ec.option":{deep:!0,handler:function(t,e){this.setOption(t)}}},onReady:function(){this.ec?this.ec.lazyLoad||this.init():console.warn('组件需绑定 ec 变量，例：<ec-canvas id="mychart-dom-bar" canvas-id="mychart-bar" ec="{{ ec }}"></ec-canvas>')},methods:{compareVersion:function(t,e){t=t.split("."),e=e.split(".");for(var n=Math.max(t.length,e.length);t.length<n;)t.push("0");for(;e.length<n;)e.push("0");for(var a=0;a<n;a++){var i=parseInt(t[a]),c=parseInt(e[a]);if(i>c)return 1;if(i<c)return-1}return 0},init:function(e){var n=t.getSystemInfoSync().SDKVersion,a=this.compareVersion(n,"2.9.0")>=0;if(this.forceUseOldCanvas&&(a&&console.warn("开发者强制使用旧canvas,建议关闭"),a=!1),this.isUseNewCanvas=a&&!this.forceUseOldCanvas,this.isUseNewCanvas)console.log('微信基础库版本大于2.9.0，开始使用<canvas type="2d"/>'),this.initByNewWay(e);else{if(!(this.compareVersion(n,"1.9.91")>=0))return void console.error("微信基础库版本过低，需大于等于 1.9.91。参见：https://github.com/ecomfe/echarts-for-weixin#%E5%BE%AE%E4%BF%A1%E7%89%88%E6%9C%AC%E8%A6%81%E6%B1%82");console.warn("建议将微信基础库调整大于等于2.9.0版本。升级后绘图将有更好性能"),this.initByOldWay(e)}},initByOldWay:function(e){c=t.createCanvasContext(this.canvasId,this);var n=new r.default(c,this.canvasId,!1),a=this;o.setCanvasCreator((function(){return n})),t.createSelectorQuery().in(this).select(".ec-canvas").boundingClientRect((function(t){"function"==typeof e?a.$curChart=e(n,t.width,t.height,1):a.ec?a.initChart(n,t.width,t.height,1):a.triggerEvent("init",{canvas:n,width:t.width,height:t.height,devicePixelRatio:1})})).exec()},initByNewWay:function(e){var n=this;t.createSelectorQuery().in(this).select(".ec-canvas").fields({node:!0,size:!0}).exec((function(a){var i=a[0].node,c=t.getSystemInfoSync().pixelRatio,s=a[0].width,u=a[0].height,h=i.getContext("2d"),f=new r.default(h,n.canvasId,!0,i);o.setCanvasCreator((function(){return f})),"function"==typeof e?n.$curChart=e(f,s,u,c):n.ec?n.initChart(f,s,u,c):n.triggerEvent("init",{canvas:f,width:s,height:u,devicePixelRatio:c})}))},setOption:function(t){this.$curChart&&this.$curChart.setOption?this.$curChart.setOption(t):this.toHandleList.push(t)},canvasToTempFilePath:function(e){var n=this;this.isUseNewCanvas?t.createSelectorQuery().in(this).select(".ec-canvas").fields({node:!0,size:!0}).exec((function(n){var a=n[0].node;e.canvas=a,t.canvasToTempFilePath(e)})):(e.canvasId||(e.canvasId=this.canvasId),c.draw(!0,(function(){t.canvasToTempFilePath(e,n)})))},touchStart:function(t){if(this.ec.stopTouchEvent)return t.preventDefault(),void t.stopPropagation();if(this.$emit("touchstart",t),this.$curChart&&t.touches.length>0){var e=t.touches[0],n=this.$curChart.getZr().handler;n&&(n.dispatch("mousedown",{zrX:e.x,zrY:e.y}),n.dispatch("mousemove",{zrX:e.x,zrY:e.y}),n.processGesture(s(t),"start"))}},touchMove:function(t){if(this.ec.stopTouchEvent)return t.preventDefault(),void t.stopPropagation();if(this.$emit("touchmove",t),this.$curChart&&t.touches.length>0){var e=t.touches[0],n=this.$curChart.getZr().handler;n&&(n.dispatch("mousemove",{zrX:e.x,zrY:e.y}),n.processGesture(s(t),"change"))}},touchEnd:function(t){if(this.ec.stopTouchEvent)return t.preventDefault(),void t.stopPropagation();if(this.$emit("touchend",t),this.$curChart){var e=t.changedTouches?t.changedTouches[0]:{},n=this.$curChart.getZr().handler;n&&(n.dispatch("mouseup",{zrX:e.x,zrY:e.y}),n.dispatch("click",{zrX:e.x,zrY:e.y}),n.processGesture(s(t),"end"))}},initChart:function(t,e,n,a){this.$curChart=o.init(t,null,{width:e,height:n,devicePixelRatio:a}),t.setChart(this.$curChart),this.$curChart.setOption(this.ec.option)}}};e.default=u}).call(this,n("bc2e").default)},"99f8":function(t,e,n){},d9f9:function(t,e,n){n.d(e,"b",(function(){return a})),n.d(e,"c",(function(){return i})),n.d(e,"a",(function(){}));var a=function(){this.$createElement;this._self._c},i=[]}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/uni-ec-canvas/uni-ec-canvas-create-component",{"pages/match/components/uni-ec-canvas/uni-ec-canvas-create-component":function(t,e,n){n("543d").createComponent(n("6a8b"))}},[["pages/match/components/uni-ec-canvas/uni-ec-canvas-create-component"]]]); 
 			}); 	require("pages/match/components/uni-ec-canvas/uni-ec-canvas.js");
 		__wxRoute = 'pages/match/components/warwatch';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/components/warwatch.js';	define("pages/match/components/warwatch.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes"),require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/components/warwatch"],{"12d0":function(e,t,n){n.r(t);var i=n("740d"),o=n("e2da");for(var a in o)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(a);n("9ef2");var r=n("f0c5"),c=Object(r.a)(o.default,i.b,i.c,!1,null,"55a2df39",null,!1,i.a,void 0);t.default=c.exports},"1a5b":function(e,t,n){var i=n("fb8a");n.n(i).a},"2c48":function(e,t,n){n.d(t,"b",(function(){return i})),n.d(t,"c",(function(){return o})),n.d(t,"a",(function(){}));var i=function(){this.$createElement;this._self._c,this.$initSSP(),"augmented"===this.$scope.data.scopedSlotsCompiler&&this.$setSSP("error",{error:this.error}),this.$callSSP()},o=[]},"63df":function(e,t,n){n.r(t);var i=n("2c48"),o=n("9668");for(var a in o)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(a);n("1a5b");var r=n("f0c5"),c=Object(r.a)(o.default,i.b,i.c,!1,null,"290d4444",null,!1,i.a,void 0);t.default=c.exports},"740d":function(e,t,n){n.d(t,"b",(function(){return o})),n.d(t,"c",(function(){return a})),n.d(t,"a",(function(){return i}));var i={mescrollUni:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/mescroll-uni/components/mescroll-uni/mescroll-uni")]).then(n.bind(null,"e395"))},"u-Input":function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u--input/u--input")]).then(n.bind(null,"c42f"))},uPopup:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-popup/u-popup")]).then(n.bind(null,"946e"))},uPicker:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-picker/u-picker")]).then(n.bind(null,"b6e2"))}},o=function(){var e=this,t=(e.$createElement,e._self._c,e.__map(e.matchInfoList.ground_name,(function(t,n){return{$orig:e.__get_orig(t),l2:e.__map(e.schedule[n],(function(t,n){return{$orig:e.__get_orig(t),m0:void 0!==t.group_id?e.getCurrentProject(t.group_id):null,g0:void 0!==t.group_id?t.c_group.length:null,g1:void 0!==t.group_id?t.c_type.length:null,m1:void 0===t.group_id||t.team_name_a?null:e.getname(t.name_a),l0:void 0!==t.group_id?e.__map(t.score,(function(n,i){return{$orig:e.__get_orig(n),g2:""!==n.top?t.score.length:null}})):null,l1:void 0!==t.group_id?e.__map(t.score,(function(n,i){return{$orig:e.__get_orig(n),g3:""!==n.bot?t.score.length:null}})):null,m2:void 0===t.group_id||t.team_name_b?null:e.getname(t.name_b)}}))}}))),n=e.__map(e.team_platoon,(function(t,n){return{$orig:e.__get_orig(t),l4:e.getScoreItem(t.score),l5:e.getScoreItem(t.score)}}));e._isMounted||(e.e0=function(t){e.canvasPhoto=!1},e.e1=function(t){e.poshow=!1},e.e2=function(t){e.show=!1},e.e3=function(t){e.timeShow=!1},e.e4=function(t){e.timeShow=!1}),e.$mp.data=Object.assign({},{$root:{l3:t,l6:n}})},a=[]},9668:function(e,t,n){n.r(t);var i=n("be29"),o=n.n(i);for(var a in i)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return i[e]}))}(a);t.default=o.a},"9ef2":function(e,t,n){var i=n("f707");n.n(i).a},be29:function(e,t,n){(function(e,i){var o=n("4ea4");Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var a=o(n("2eee")),r=o(n("9523")),c=o(n("c973")),s=o(n("bc56")),u=n("ccf4"),l=n("5cb7");function f(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,i)}return n}function m(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?f(Object(n),!0).forEach((function(t){(0,r.default)(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):f(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}var d=null,p={name:"uqrcode",props:{canvasId:{type:String,required:!0},value:{type:[String,Number]},options:{type:Object,default:function(){return{}}},size:{type:[String,Number],default:200},sizeUnit:{type:String,default:"px"},fileType:{type:String,default:"png"},start:{type:Boolean,default:!0},auto:{type:Boolean,default:!0},hide:{type:Boolean,default:!1},type:{type:String,default:function(){return"2d"}},queue:{type:Boolean,default:!1},isQueueLoadImage:{type:Boolean,default:!1},loading:{type:Boolean,default:void 0},h5SaveIsDownload:{type:Boolean,default:!1},h5DownloadName:{type:String,default:"uQRCode"}},data:function(){return{canvas:void 0,canvasType:void 0,canvasContext:void 0,makeDelegate:void 0,drawDelegate:void 0,toTempFilePathDelegate:void 0,makeExecuted:!1,makeing:!1,drawing:!1,isError:!1,error:void 0,isH5Save:!1,tempFilePath:"",templateOptions:{size:0,width:0,height:0,canvasWidth:0,canvasHeight:0,canvasTransform:"",canvasDisplay:!1},uqrcodeOptions:{data:""},plugins:[],makeingPattern:[[[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0]],[[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!1,!1,!1],[!0,!0,!0,!0,!0,!0,!1,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!1,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!1,!0,!0,!0]],[[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!1,!1,!1],[!0,!0,!0,!0,!0,!0,!0,!1,!1,!1],[!0,!0,!0,!0,!0,!0,!0,!1,!1,!1],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!0,!0,!0]],[[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!1,!1,!1,!1,!1,!1,!1],[!0,!0,!0,!1,!1,!1,!1,!1,!1,!1],[!0,!0,!0,!1,!1,!1,!1,!1,!1,!1],[!0,!0,!0,!1,!1,!1,!1,!1,!1,!1],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0],[!0,!0,!0,!0,!0,!0,!0,!0,!0,!0]]]}},watch:{type:{handler:function(e){["2d"].includes(e)?this.canvasType=e:this.canvasType=void 0},immediate:!0},value:{handler:function(){this.auto&&this.remake()}},size:{handler:function(){this.auto&&this.remake()}},options:{handler:function(){this.auto&&this.remake()},deep:!0},makeing:{handler:function(e){e||"function"==typeof this.toTempFilePathDelegate&&this.toTempFilePathDelegate()}}},mounted:function(){this.templateOptions.size="rpx"==this.sizeUnit?e.upx2px(this.size):this.size,this.templateOptions.width=this.templateOptions.size,this.templateOptions.height=this.templateOptions.size,this.templateOptions.canvasWidth=this.templateOptions.size,this.templateOptions.canvasHeight=this.templateOptions.size,"2d"==this.canvasType||(this.templateOptions.canvasTransform="scale(".concat(this.templateOptions.size/this.templateOptions.canvasWidth,", ").concat(this.templateOptions.size/this.templateOptions.canvasHeight,")")),this.start&&this.make()},methods:{getTemplateOptions:function(){var t="rpx"==this.sizeUnit?e.upx2px(this.size):this.size;return h(this.templateOptions,{size:t,width:t,height:t})},getUqrcodeOptions:function(){return h(this.options,{data:String(this.value),size:Number(this.templateOptions.size)})},resetCanvas:function(e){var t=this;this.templateOptions.canvasDisplay=!1,this.$nextTick((function(){t.templateOptions.canvasDisplay=!0,t.$nextTick((function(){e&&e()}))}))},draw:function(){var t=arguments,n=this;return(0,c.default)(a.default.mark((function i(){var o,r,c,l,f,m;return a.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(o=t.length>0&&void 0!==t[0]?t[0]:{},r=t.length>1&&void 0!==t[1]&&t[1],"function"!=typeof o.success&&(o.success=function(){}),"function"!=typeof o.fail&&(o.fail=function(){}),"function"!=typeof o.complete&&(o.complete=function(){}),!n.drawing){i.next=11;break}if(r){i.next=9;break}return n.drawDelegate=function(){n.draw(o,!0)},i.abrupt("return");case 9:i.next=12;break;case 11:n.drawing=!0;case 12:if(n.canvasId){i.next=19;break}return console.error("[uQRCode]: canvasId must be set!"),n.isError=!0,n.drawing=!1,o.fail({errMsg:"[uQRCode]: canvasId must be set!"}),o.complete({errMsg:"[uQRCode]: canvasId must be set!"}),i.abrupt("return");case 19:if(n.value){i.next=26;break}return console.error("[uQRCode]: value must be set!"),n.isError=!0,n.drawing=!1,o.fail({errMsg:"[uQRCode]: value must be set!"}),o.complete({errMsg:"[uQRCode]: value must be set!"}),i.abrupt("return");case 26:if(n.templateOptions=n.getTemplateOptions(),n.uqrcodeOptions=n.getUqrcodeOptions(),"string"==typeof n.uqrcodeOptions.errorCorrectLevel&&(n.uqrcodeOptions.errorCorrectLevel=s.default.errorCorrectLevel[n.uqrcodeOptions.errorCorrectLevel]),void 0===n.options.useDynamicSize&&(n.uqrcodeOptions.useDynamicSize=!0),c=d=new s.default,n.plugins.forEach((function(e){return c.register(e.plugin)})),c.setOptions(n.uqrcodeOptions),c.make(),l=null,"2d"!==n.canvasType){i.next=50;break}return i.next=38,new Promise((function(t){e.createSelectorQuery().in(n).select("#".concat(n.canvasId)).fields({node:!0,size:!0}).exec((function(e){t(e[0].node)}))}));case 38:f=n.canvas=i.sent,l=n.canvasContext=f.getContext("2d"),n.templateOptions.canvasWidth=c.size,n.templateOptions.canvasHeight=c.size,n.templateOptions.canvasTransform="",m=e.getSystemInfoSync().pixelRatio,f.width=c.dynamicSize*m,f.height=c.dynamicSize*m,l.scale(m,m),c.loadImage=n.getLoadImage((function(e){return new Promise((function(t,n){var i=f.createImage();i.src=e,i.onload=function(){t(i)},i.onerror=function(e){n(e)}}))})),i.next=55;break;case 50:l=n.canvasContext=e.createCanvasContext(n.canvasId,n),n.templateOptions.canvasWidth=c.dynamicSize,n.templateOptions.canvasHeight=c.dynamicSize,n.templateOptions.canvasTransform="scale(".concat(n.templateOptions.size/n.templateOptions.canvasWidth,", ").concat(n.templateOptions.size/n.templateOptions.canvasHeight,")"),c.loadImage=n.getLoadImage((function(t){return new Promise((function(n,i){if(t.startsWith("http"))e.getImageInfo({src:t,success:function(e){n(e.path)},fail:function(e){i(e)}});else{if(t.startsWith("."))throw console.error("[uQRCode]: 本地图片路径仅支持绝对路径！"),new Error("[uQRCode]: local image path only supports absolute path!");n(t)}}))}));case 55:c.canvasContext=l,setTimeout((function(){var e=n.plugins.find((function(e){return e.name==c.style})),t=e?e.drawCanvas:"drawCanvas";(n.queue?function(){return u.queueDraw.exec((function(){return c[t]()}))}:function(){return c[t]()})().then((function(){if(n.drawDelegate){var e=n.drawDelegate;n.drawDelegate=void 0,e()}else n.drawing=!1,o.success()})).catch((function(e){if(console.log(e),n.drawDelegate){var t=n.drawDelegate;n.drawDelegate=void 0,t()}else n.drawing=!1,n.isError=!0,o.fail(e)})).finally((function(){o.complete()}))}),300);case 57:case"end":return i.stop()}}),i)})))()},make:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.makeExecuted=!0,this.makeing=!0,this.isError=!1,"function"!=typeof t.success&&(t.success=function(){}),"function"!=typeof t.fail&&(t.fail=function(){}),"function"!=typeof t.complete&&(t.complete=function(){}),this.resetCanvas((function(){clearTimeout(e.makeDelegate),e.makeDelegate=setTimeout((function(){e.draw({success:function(){setTimeout((function(){t.success(),e.complete(!0)}),300)},fail:function(n){t.fail(n),e.error=n,e.complete(!1,n.errMsg)},complete:function(){t.complete(),e.makeing=!1}})}),300)}))},remake:function(e){this.$emit("change"),this.make(e)},complete:function(){var e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";e?this.$emit("complete",{success:e}):this.$emit("complete",{success:e,errMsg:t})},toTempFilePath:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("function"!=typeof n.success&&(n.success=function(){}),"function"!=typeof n.fail&&(n.fail=function(){}),"function"!=typeof n.complete&&(n.complete=function(){}),!this.makeExecuted){console.error("[uQRCode]: make() 方法从未调用！请先成功调用 make() 后再进行操作。");var i={errMsg:"[uQRCode]: make() method has never been executed! please execute make() successfully before operating."};return n.fail(i),void n.complete(i)}if(this.isError)return n.fail(this.error),void n.complete(this.error);if(this.makeing)this.toTempFilePathDelegate=function(){t.toTempFilePath(n)};else if(this.toTempFilePathDelegate=null,"2d"===this.canvasType)try{var o=null;o=this.canvas.toDataURL(),n.success({tempFilePath:o}),n.complete({tempFilePath:o})}catch(e){n.fail(e),n.complete(e)}else e.canvasToTempFilePath({canvasId:this.canvasId,fileType:this.fileType,width:Number(this.templateOptions.canvasWidth),height:Number(this.templateOptions.canvasHeight),destWidth:Number(this.templateOptions.size),destHeight:Number(this.templateOptions.size),success:function(e){n.success(e)},fail:function(e){n.fail(e)},complete:function(){n.complete()}},this)},save:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};"function"!=typeof n.success&&(n.success=function(){}),"function"!=typeof n.fail&&(n.fail=function(){}),"function"!=typeof n.complete&&(n.complete=function(){}),this.toTempFilePath({success:function(o){if("2d"===t.canvasType){var a=new RegExp("^data:image/png;base64,","g"),r=o.tempFilePath.replace(a,""),c=i.getFileSystemManager(),s="".concat(i.env.USER_DATA_PATH,"/").concat((new Date).getTime()).concat(Math.random().toString().split(".")[1],".png");c.writeFile({filePath:s,data:r,encoding:"base64",success:function(t){e.saveImageToPhotosAlbum({filePath:s,success:function(e){n.success(e)},fail:function(e){n.fail(e)},complete:function(){n.complete()}})},fail:function(e){n.fail(e)},complete:function(){n.complete()}})}else e.saveImageToPhotosAlbum({filePath:o.tempFilePath,success:function(e){n.success(e)},fail:function(e){n.fail(e)},complete:function(){n.complete()}})},fail:function(e){n.fail(e),n.complete(e)}})},onClick:function(e){this.$emit("click",e)},getInstance:function(){return d},registerStyle:function(e){if("style"!=e.Type)return console.warn("[uQRCode]: registerStyle 仅支持注册 style 类型的扩展！"),{errMsg:"registerStyle 仅支持注册 style 类型的扩展！"};"function"==typeof e&&this.plugins.push({plugin:e,name:e.Name,drawCanvas:e.DrawCanvas})},getLoadImage:function(e){var t=this;return"function"==typeof e?function(n){return t.isQueueLoadImage?u.queueLoadImage.exec((function(){return new Promise((function(t,i){setTimeout((function(){var o=l.cacheImageList.find((function(e){return e.src==n}));o?t(o.img):e(n).then((function(e){l.cacheImageList.push({src:n,img:e}),t(e)})).catch((function(e){i(e)}))}),10)}))})):e(n)}:function(e){return Promise.resolve(e)}}}};function h(){var e,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},i=arguments.length>2&&void 0!==arguments[2]&&arguments[2];for(var o in e=i?t:m({},t),n){var a=n[o];null!=a&&(a.constructor==Object?e[o]=this.deepReplace(e[o],a):a.constructor!=String||a?e[o]=a:e[o]=e[o])}return e}t.default=p}).call(this,n("543d").default,n("bc2e").default)},cab7:function(e,t,n){(function(e){var i=n("4ea4");Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=n("dc49"),a=(i(n("63df")),{name:"warwatch",props:{comId:{type:Number},statusId:{type:Number}},data:function(){return{customStyle:{width:"200rpx"},canvasPhoto:!1,team_row:"",team_field_max:"",ground_name:"",poshow:!1,value:"",timeShow:!1,columns:[],matchInfoList:{},time:"",schedule:[],colorList:[],name_list:[],team_platoon:[],noticeURL:"",canvasValue:"http://www.baidu.com",qrcodeSrc:"",imgsrc:"",keyIndex:0,screenWidth:!1,foldList:{},comId2:"",page:1,isTrue:!0,oldArr:[],isMore:!1}},mounted:function(){0!=this.comId&&""!=this.comId&&null!=this.comId&&this.matchInfo()},methods:{moreBtn:function(){this.comId2,this.value,this.page++,this.matchInfo(!0)},folding:function(e){var t=e;return 2==this.foldList[t]?this.foldList[t]:1},ground_fold:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,i="Platoon_MatchId_"+this.comId,o=e.getStorageSync(i);o=o?JSON.parse(o):{};var a=t;for(var r in o[a]=n,this.keyIndex=t,e.setStorageSync(i,JSON.stringify(o)),this.foldList=o,o)2!=o[r]&&(this.screenWidth=!1)},previewImage:function(t){e.previewImage({urls:[t.target.src],current:t.target.src,indicator:"default",loop:!1,success:function(e){},fail:function(e){}})},canvasA:function(t){var n=this;if(t.live_url.includes("room_id")){var i=encodeURIComponent(JSON.stringify({path:"pages/index/index",pid:1}));e.navigateTo({url:t.live_url+"&custom_params=".concat(i)})}else{var a={id:t.id,url:t.live_url};(0,o.create_qrcode)(a).then((function(e){n.imgsrc=e.path_url,n.canvasPhoto=!0}))}},canvasB:function(t){var n=this;if(t.live_url.includes("room_id")){var i=encodeURIComponent(JSON.stringify({path:"pages/index/index",pid:1}));e.navigateTo({url:t.live_url+"&custom_params=".concat(i)})}else{var a={id:t.id,url:t.live_url};(0,o.create_qrcode)(a).then((function(e){n.imgsrc=e.path_url,n.canvasPhoto=!0}))}},tapNameA:function(t){var n={id:t.user_id_a,user_name:t.name_a};e.navigateTo({url:"/pages/match/playinfo?query="+JSON.stringify(n)})},tapNameB:function(t){var n={id:t.user_id_b,user_name:t.name_b};e.navigateTo({url:"/pages/match/playinfo?query="+JSON.stringify(n)})},noticeTap:function(){var t=this.noticeURL;if(/(jpg)|(png)|(jpeg)|(JPG)|(PNG)|(JPEG)$/.test(t))e.previewImage({urls:this.noticeURL,longPressActions:{success:function(e){},fail:function(e){console.log(e.errMsg)}}});else{e.showLoading({title:"正在打开",mask:!0});var n=this.noticeURL[0];e.downloadFile({url:n,success:function(t){var n=t.tempFilePath;setTimeout((function(){e.openDocument({filePath:n,success:function(t){console.log(t),e.hideLoading()}})}),3e3)},fail:function(e){console.log("打开失败")}})}},getScoreItem:function(e){if(!e)return new Array(3);var t=3-e.length;return t>0?new Array(t):[]},getNotice:function(){var e=this,t={com_id:this.comId};(0,o.get_notice)(t).then((function(t){e.noticeURL=t}))},goGame:function(t,n){var i=this;if(this.team_row=t.place.col,2==t.type){var a={id:t.id};(0,o.team_detail)(a).then((function(e){i.team_platoon=e.team_platoon,i.ground_name=e.ground_name,i.team_field_max=e.team_field_max,i.team_platoon.length>0&&(i.poshow=!0)})).catch((function(e){}))}var r={group_id:t.group_id,id:t.pandect_id,bstatus:t.bstatus,status:t.status,wheel_name:t.wheel_name,stage:t.stage,ground_name:n,site:t.place.col,group_name:t.group_name,match_time:t.match_time,com_type:t.com_system_type,second_order:t.second_order,com_id:t.com_id,type:t.type,round_num:t.score,winner_id:t.winner_id,clash_info:{name_a:t.name_a,name_b:t.name_b,one_limit_a:t.one_limit_a,one_limit_b:t.one_limit_b,sign_id_a:t.sign_id_a,sign_id_b:t.sign_id_b,site_a:t.site_a,site_b:t.site_b,team_name_a:t.team_name_a,team_name_b:t.team_name_b,three_limit_a:t.three_limit_a,three_limit_b:t.three_limit_b,two_limit_a:t.two_limit_a,two_limit_b:t.two_limit_b,user_id_a:t.user_id_a,user_id_b:t.user_id_b}};2!=t.type&&e.navigateTo({url:"/pages/match/have?query="+JSON.stringify(r)})},newGame:function(t){e.navigateTo({url:"/pages/match/matchdeatilgoing?comId="+this.comId})},matchInfo:function(){var t=this,n=arguments.length>0&&void 0!==arguments[0]&&arguments[0];e.showLoading({title:"加载中",mask:!0});var i={com_id:this.comId,start_date:this.value.toString()};(0,o.match_info)(i).then((function(i){t.matchInfoList=i,t.colorList=i.group_list,n||(t.value=i.com_time[0]),t.columns=[t.matchInfoList.com_time],t.comId2=i.id;var o={com_id:i.id,date:t.value,page:t.page,limit:100};t.matchSchedule(o),t.getNotice(),e.hideLoading()}))},getCurrentProject:function(e){return this.colorList.filter((function(t){return t.id==e}))[0].color},timeTap:function(){this.timeShow=!0},matchSchedule:function(t){var n=this;this.isTrue=!1,e.showLoading({title:"加载中",mask:!0}),(0,o.match_schedule)(t).then((function(t){if(console.log(t),t.length>0){if(n.isMore=!0,n.schedule.length>0){console.log(n.schedule.flat().concat(t));var i=[];i=n.schedule.flat().concat(t);var o=[];n.matchInfoList.ground_name.forEach((function(e,t){var a=i.filter((function(t){return t.place.col==e.col}));a=a.sort((function(e,t){return Number(e.place.row)-Number(t.place.row)}));for(var r=new Array(Number(a.slice(-1)[0].place.row)).fill({}),c=Number(a.slice(-1)[0].place.row),s=0;s<c;s++)for(var u=0;u<a.length;u++)if(a[u].place.row==s+1){r[s]=a[u];break}console.log(r),o.push(r),n.schedule=o})),console.log(n.schedule)}else n.oldArr=n.oldArr.concat(t),console.log(n.oldArr),n.matchInfoList.ground_name.forEach((function(e,t){var i=n.oldArr.filter((function(t){return t.place.col==e.col}));i=i.sort((function(e,t){return Number(e.place.row)-Number(t.place.row)}));for(var o=new Array(Number(i.slice(-1)[0].place.row)).fill({}),a=Number(i.slice(-1)[0].place.row),r=0;r<a;r++)for(var c=0;c<i.length;c++)if(i[c].place.row==r+1){o[r]=i[c];break}n.schedule.push(o)})),console.log(n.schedule),e.hideLoading();n.isTrue=!0}else n.isMore=!1}))},getname:function(e){if(e){if(e.split(",").length>2){var t=e.split(",");return t[0]+"-"+t[t.length-1]}return e}return""},confirm:function(e){this.schedule=[],this.oldArr=[],this.timeShow=!1,this.value=e.value[0],this.page=1,this.matchInfo(!0)}},onReachBottom:function(){console.log("页面触底了")}});t.default=a}).call(this,n("543d").default)},e2da:function(e,t,n){n.r(t);var i=n("cab7"),o=n.n(i);for(var a in i)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return i[e]}))}(a);t.default=o.a},f707:function(e,t,n){},fb8a:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["pages/match/components/warwatch-create-component",{"pages/match/components/warwatch-create-component":function(e,t,n){n("543d").createComponent(n("12d0"))}},[["pages/match/components/warwatch-create-component"]]]); 
 			}); 	require("pages/match/components/warwatch.js");
 		__wxRoute = 'pages/match/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/index.js';	define("pages/match/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/index"],{2415:function(n,e,t){t.r(e);var c=t("55bd"),u=t.n(c);for(var a in c)["default"].indexOf(a)<0&&function(n){t.d(e,n,(function(){return c[n]}))}(a);e.default=u.a},4106:function(n,e,t){t.d(e,"b",(function(){return c})),t.d(e,"c",(function(){return u})),t.d(e,"a",(function(){}));var c=function(){this.$createElement;this._self._c},u=[]},"55bd":function(n,e){},bf35:function(n,e,t){(function(n,e){var c=t("4ea4");t("3a30"),c(t("66fd"));var u=c(t("c751"));n.__webpack_require_UNI_MP_PLUGIN__=t,e(u.default)}).call(this,t("bc2e").default,t("543d").createPage)},c751:function(n,e,t){t.r(e);var c=t("4106"),u=t("2415");for(var a in u)["default"].indexOf(a)<0&&function(n){t.d(e,n,(function(){return u[n]}))}(a);var r=t("f0c5"),f=Object(r.a)(u.default,c.b,c.c,!1,null,null,null,!1,c.a,void 0);e.default=f.exports}},[["bf35","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/index.js");
 		__wxRoute = 'pages/match/eventDetails';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/eventDetails.js';	define("pages/match/eventDetails.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/eventDetails"],{"085d":function(t,e,o){},"0912":function(t,e,o){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=o("d176"),i=o("dc49"),s={data:function(){return{list1:[{name:"组别项目"},{name:"赛事须知"}],tabId:0,colorObject:n.colorObject,swiperList:[],user_type:0,statusList:"",com_project:[],matchList:{},listId:0,matchContent:"",oldTime:0,overTime:0,newTime:0,PdfFiel:"",showId:"",isShare:"",liveAddre:"",noticeObj:{},liveShow:!1,showNotice:!1,showif:!1}},onShareAppMessage:function(){var t=this.matchList.name;return console.log(this.matchList.name),{title:t,path:"/pages/match/eventDetails?id="+this.showId}},onShareTimeline:function(){return{title:this.matchList.name}},onLoad:function(t){this.showId=t.id,this.get_match_notice()},onShow:function(){this.getData(),console.log(),this.swiperList[0]={image:this.$store.getters.my_bg_img}},methods:{choose:function(){t.openLocation({latitude:Number(this.matchList.lat),longitude:Number(this.matchList.lng),success:function(){console.log("success")}})},playp:function(){var e;console.log(this.matchList.major),e=this.matchList.major.replaceAll(/[^(\d+)]/g,""),console.log(e),t.makePhoneCall({phoneNumber:e,success:function(t){console.log(t)},fail:function(t){console.log(t)}})},appref:function(){var e=this;t.showModal({title:"",content:"确定申请执裁吗？",success:function(o){if(console.log(o),o.confirm){var n={com_id:e.showId};(0,i.apply_ref)(n).then((function(e){t.showToast({title:"申请成功",icon:"none"})}))}else o.cancel&&console.log("用户点击取消")}})},showBigImg:function(){console.log(22222);var e=[];e.push(this.noticeObj.img),console.log(e,"图片的地址"),t.previewImage({current:0,urls:e})},goben:function(){t.navigateTo({url:this.noticeObj.url})},livePage:function(t){this.liveAddre=t,this.liveShow=!0},goNativeindex:function(){t.navigateToMiniProgram({appId:noticeObj.appid,path:noticeObj.url,envVersion:"release",success:function(t){console.log("打开成功",t)},fail:function(t){console.log(t)}})},get_match_notice:function(){var t=this,e={com_id:this.showId};(0,i.get_match_notice)(e).then((function(e){console.log(e),t.noticeObj=e,console.log(t.noticeObj.img,111),t.showNotice=!0}))},gotabpolice:function(){console.log(123),t.navigateTo({url:"/pages/tabbar/index"})},tapparse:function(e){var o=e.href.replace("http://","https://");t.showLoading({title:"正在打开",mask:!0}),t.downloadFile({url:o,success:function(e){var o=e.tempFilePath;setTimeout((function(){t.hideLoading()}),3e3),t.openDocument({filePath:o,success:function(t){console.log("打开文档成功")}})}})},goHome:function(){console.log(222),this.isShare&&(console.log(111),t.navigateTo({url:"@/pages/tabbar/index"}))},getData:function(){var t=this;(0,i.com_project)(this.showId).then((function(e){t.matchList=e,t.user_type=e.user_type,e.com_project.forEach((function(t){t.age&&(t.age=t.age.replace(",","至"))})),t.listId=e.id,t.com_project=e.com_project;var o=t.matchList.apply_start_time.replaceAll("-","/"),n=t.matchList.end_time.replaceAll("-","/");t.oldTime=new Date(o).getTime(),t.overTime=new Date(n).getTime(),t.newTime=(new Date).getTime(),2==t.matchList.status?t.newTime<t.oldTime?t.statusList="未开始":t.newTime>=t.oldTime&&t.newTime<=t.overTime?t.statusList="报名中":t.newTime>=t.overTime&&(t.statusList="未开始"):3==t.matchList.status?t.statusList="准备中":4==t.matchList.status?t.statusList="进行中":5==t.matchList.status&&(t.statusList="已结束"),t.showif=!0}))},getStutas:n.getStutas,go:function(){if(""==this.PdfFiel)return t.$u.toast("暂无竞赛规程");console.log(this.PdfFiel),t.showLoading({title:"正在打开",mask:!0}),t.downloadFile({url:this.PdfFiel,success:function(e){var o=e.tempFilePath;setTimeout((function(){t.hideLoading()}),3e3),t.openDocument({filePath:o,success:function(t){console.log("打开文档成功")}})}})},goSuccessful:function(){var e=this.listId;t.navigateTo({url:"successful?com_id="+e+"&id="+this.showId})},tabSwitch:function(t,e){var o=this;this.tabId=t.index,1==t.index&&(0,i.get_rule)({com_id:this.listId}).then((function(t){console.log(t,111),o.PdfFiel=t.com_info.rule,o.matchContent=t.content}))},goSignup:function(e){console.log(e),t.navigateTo({url:"signup?detail="+JSON.stringify(e)})}}};e.default=s}).call(this,o("543d").default)},"3f93":function(t,e,o){(function(t,e){var n=o("4ea4");o("3a30"),n(o("66fd"));var i=n(o("da63"));t.__webpack_require_UNI_MP_PLUGIN__=o,e(i.default)}).call(this,o("bc2e").default,o("543d").createPage)},a174:function(t,e,o){var n=o("085d");o.n(n).a},be12:function(t,e,o){o.r(e);var n=o("0912"),i=o.n(n);for(var s in n)["default"].indexOf(s)<0&&function(t){o.d(e,t,(function(){return n[t]}))}(s);e.default=i.a},da63:function(t,e,o){o.r(e);var n=o("ff6f"),i=o("be12");for(var s in i)["default"].indexOf(s)<0&&function(t){o.d(e,t,(function(){return i[t]}))}(s);o("a174");var c=o("f0c5"),a=Object(c.a)(i.default,n.b,n.c,!1,null,"274815a3",null,!1,n.a,void 0);e.default=a.exports},ff6f:function(t,e,o){o.d(e,"b",(function(){return i})),o.d(e,"c",(function(){return s})),o.d(e,"a",(function(){return n}));var n={uSwiper:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-swiper/u-swiper")]).then(o.bind(null,"d2bc"))},uTabs:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-tabs/u-tabs")]).then(o.bind(null,"94e0"))},uButton:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-button/u-button")]).then(o.bind(null,"c8d2"))},uParse:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-parse/u-parse")]).then(o.bind(null,"8d33"))},uPopup:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-popup/u-popup")]).then(o.bind(null,"946e"))}},i=function(){var t=this,e=(t.$createElement,t._self._c,t.showif?t.getStutas(t.matchList):null),o=t.showif&&0==t.tabId?t.__map(t.com_project,(function(e,o){return{$orig:t.__get_orig(e),m1:"报名中"!=t.getStutas(t.matchList)||e.count==e.limit}})):null;t._isMounted||(t.e0=function(e){t.showNotice=!1},t.e1=function(e){e.stopPropagation(),t.showNotice=!1}),t.$mp.data=Object.assign({},{$root:{m0:e,l0:o}})},s=[]}},[["3f93","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/eventDetails.js");
 		__wxRoute = 'pages/match/frequentOperation';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/frequentOperation.js';	define("pages/match/frequentOperation.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/frequentOperation"],{"1afa":function(n,e,u){(function(n){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var u={data:function(){return{}},methods:{leftClick:function(){console.log(123),n.navigateTo({url:"../../pages/tabbar/index"})}}};e.default=u}).call(this,u("543d").default)},3479:function(n,e,u){u.d(e,"b",(function(){return t})),u.d(e,"c",(function(){return o})),u.d(e,"a",(function(){return a}));var a={uNavbar:function(){return Promise.all([u.e("common/vendor"),u.e("uni_modules/uview-ui/components/u-navbar/u-navbar")]).then(u.bind(null,"01f4"))},uIcon:function(){return Promise.all([u.e("common/vendor"),u.e("uni_modules/uview-ui/components/u-icon/u-icon")]).then(u.bind(null,"6483"))}},t=function(){this.$createElement;this._self._c},o=[]},"34eb9":function(n,e,u){(function(n,e){var a=u("4ea4");u("3a30"),a(u("66fd"));var t=a(u("df52"));n.__webpack_require_UNI_MP_PLUGIN__=u,e(t.default)}).call(this,u("bc2e").default,u("543d").createPage)},"68e0":function(n,e,u){},aadf:function(n,e,u){var a=u("68e0");u.n(a).a},bc8e:function(n,e,u){u.r(e);var a=u("1afa"),t=u.n(a);for(var o in a)["default"].indexOf(o)<0&&function(n){u.d(e,n,(function(){return a[n]}))}(o);e.default=t.a},df52:function(n,e,u){u.r(e);var a=u("3479"),t=u("bc8e");for(var o in t)["default"].indexOf(o)<0&&function(n){u.d(e,n,(function(){return t[n]}))}(o);u("aadf");var r=u("f0c5"),c=Object(r.a)(t.default,a.b,a.c,!1,null,"0d80e8ac",null,!1,a.a,void 0);e.default=c.exports}},[["34eb9","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/frequentOperation.js");
 		__wxRoute = 'pages/match/successful';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/successful.js';	define("pages/match/successful.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/successful","pages/match/components/teamTabs"],{"0808":function(e,t,n){n.r(t);var i=n("1f21"),o=n.n(i);for(var c in i)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return i[e]}))}(c);t.default=o.a},"1f21":function(e,t,n){(function(e){var i=n("4ea4");Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,i(n("66b2"));var o=n("dc49"),c={data:function(){return{keyword:"",listId:"",page:1,size:15,indexList:[],falg:!1,slide:[],id:"",selected:9}},onShareAppMessage:function(){var e=this.listId;return{title:this.$store.getters.title,path:"/pages/match/successful?com_id="+e}},onShareTimeline:function(){return{title:this.$store.getters.title}},onLoad:function(t){console.log("successful onLoad opt",t),e.showLoading({title:"加载中",mask:!0}),this.listId=t.com_id,t.hasOwnProperty("id")?this.id=t.id:this.id=t.com_id,this.matchList(),this.succesList(this.page,this.size)},methods:{handleClick:function(e,t,n){this.selected=n,this.keyword=t.group+t.type,this.search()},matchList:function(){var e=this;(0,o.com_project)(this.id).then((function(t,n,i){e.slide=t.com_project,console.log(11,e.slide)})).catch((function(e){}))},goplayInfo:function(t){var n={id:t.user_id,user_name:t.old_name};e.navigateTo({url:"playinfo?query="+JSON.stringify(n)})},goback:function(){e.navigateTo({url:"eventDetails"})},scrolltolower:function(){this.page++,this.succesList(this.page,this.size)},search:function(){console.log(11111),this.page=1,this.succesList(this.page,this.size)},succesList:function(t,n){var i=this;e.showLoading({title:"加载中...",mask:!0}),console.log(t,55);var c={com_id:this.listId,page:t,size:n,search:this.keyword};(0,o.com_sign)(c).then((function(n){if(console.log(n),1==t)i.indexList=n;else{if(0==n.length)return;i.indexList=i.indexList.concat(n)}i.indexList.length>0&&i.indexList.length<=15&&(i.page++,console.log(i.page,66),i.succesList(i.page,i.size)),setTimeout((function(){e.hideLoading()}),1e3)})).catch((function(e){console.log(e)}))}}};t.default=c}).call(this,n("543d").default)},"214f":function(e,t,n){n.d(t,"b",(function(){return i})),n.d(t,"c",(function(){return o})),n.d(t,"a",(function(){}));var i=function(){this.$createElement;this._self._c},o=[]},"399c":function(e,t,n){n.d(t,"b",(function(){return o})),n.d(t,"c",(function(){return c})),n.d(t,"a",(function(){return i}));var i={uSearch:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-search/u-search")]).then(n.bind(null,"1bea"))},uList:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-list/u-list")]).then(n.bind(null,"3e3c"))},uListItem:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-list-item/u-list-item")]).then(n.bind(null,"e271"))}},o=function(){this.$createElement;var e=(this._self._c,this.indexList.length);this.$mp.data=Object.assign({},{$root:{g0:e}})},c=[]},"467b":function(e,t,n){n.r(t);var i=n("399c"),o=n("0808");for(var c in o)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(c);n("c3c6");var s=n("f0c5"),u=Object(s.a)(o.default,i.b,i.c,!1,null,"34ff4268",null,!1,i.a,void 0);t.default=u.exports},"66b2":function(e,t,n){n.r(t);var i=n("214f"),o=n("dab7");for(var c in o)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(c);n("d905");var s=n("f0c5"),u=Object(s.a)(o.default,i.b,i.c,!1,null,"fbf300ee",null,!1,i.a,void 0);t.default=u.exports},bc0e:function(e,t,n){},c3c6:function(e,t,n){var i=n("bc0e");n.n(i).a},ce64:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i={props:{slider:Array,defaultId:Number},data:function(){return{selected:0}},computed:{},mounted:function(){},methods:{handleClick:function(e,t,n){console.log(this.slider,666688),console.log(e,t,n),this.selected=n,this.$emit("change",{index:e,type:t,i:n})}}};t.default=i},d640:function(e,t,n){},d905:function(e,t,n){var i=n("d640");n.n(i).a},dab7:function(e,t,n){n.r(t);var i=n("ce64"),o=n.n(i);for(var c in i)["default"].indexOf(c)<0&&function(e){n.d(t,e,(function(){return i[e]}))}(c);t.default=o.a},e084:function(e,t,n){(function(e,t){var i=n("4ea4");n("3a30"),i(n("66fd"));var o=i(n("467b"));e.__webpack_require_UNI_MP_PLUGIN__=n,t(o.default)}).call(this,n("bc2e").default,n("543d").createPage)}},[["e084","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/successful.js");
 		__wxRoute = 'pages/match/signup';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/signup.js';	define("pages/match/signup.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/signup"],{"0e9a":function(e,o,t){t.d(o,"b",(function(){return i})),t.d(o,"c",(function(){return r})),t.d(o,"a",(function(){return n}));var n={uButton:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-button/u-button")]).then(t.bind(null,"c8d2"))}},i=function(){this.$createElement;this._self._c},r=[]},"3d16":function(e,o,t){t.r(o);var n=t("ade5"),i=t.n(n);for(var r in n)["default"].indexOf(r)<0&&function(e){t.d(o,e,(function(){return n[e]}))}(r);o.default=i.a},"3dff":function(e,o,t){},"862a":function(e,o,t){t.r(o);var n=t("0e9a"),i=t("3d16");for(var r in i)["default"].indexOf(r)<0&&function(e){t.d(o,e,(function(){return i[e]}))}(r);t("c5d7");var s=t("f0c5"),a=Object(s.a)(i.default,n.b,n.c,!1,null,"bd317896",null,!1,n.a,void 0);o.default=a.exports},"98f9":function(e,o,t){(function(e,o){var n=t("4ea4");t("3a30"),n(t("66fd"));var i=n(t("862a"));e.__webpack_require_UNI_MP_PLUGIN__=t,o(i.default)}).call(this,t("bc2e").default,t("543d").createPage)},ade5:function(e,o,t){(function(e){var n=t("4ea4");Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var i=n(t("9523")),r=t("dc49"),s=t("5f88");function a(e,o){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var n=Object.getOwnPropertySymbols(e);o&&(n=n.filter((function(o){return Object.getOwnPropertyDescriptor(e,o).enumerable}))),t.push.apply(t,n)}return t}var u={components:{signupForm:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/signup-form")]).then(function(){return resolve(t("e412"))}.bind(null,t)).catch(t.oe)}},data:function(){return{arrreuq:[],proid:"",coid:"",require_list:[],shtype:"",shgroup:"",fixedData:[{label:"姓名",prop:"name",type:"input"},{label:"年龄",prop:"age",type:"number"},{label:"性别",prop:"sex",type:"sex"},{label:"手机号码",prop:"phone",type:"number"},{label:"证件号",prop:"card",type:"input"}],formLabel:[],formtBoool:!1,detail:{},form:{sign:[]},isAddFlag:!1,formShow:!0,isSign:"",signArr:[],timer:null}},onShareAppMessage:function(){var e={id:this.proid,com_id:this.coid,type:this.shtype,group:this.shgroup};return{title:this.$store.getters.title,path:"/pages/match/signup?detail="+JSON.stringify(e)}},onShareTimeline:function(){return{title:this.$store.getters.title}},onShow:function(){console.log(3),console.log(123)},onLoad:function(e){if(e.item){var o=JSON.parse(e.item);this.isSign=1,console.log(o),this.form.project_id=o.project_id,this.form.com_id=o.com_id,this.form.group_type=o.type,this.form.group=o.group,this.isAddFlag=this.form.group_type.includes("团"),this.proid=o.project_id,this.coid=o.com_id,this.shtype=o.type,this.shgroup=o.group}if(e.detail){var t=JSON.parse(e.detail);console.log(t),this.form.project_id=t.id,this.form.com_id=t.com_id,this.form.group_type=t.type,this.form.group=t.group,this.isAddFlag=this.form.group_type.includes("团"),this.proid=t.id,this.coid=t.com_id,this.shtype=t.type,this.shgroup=t.group}this.getInfo()},computed:function(e){for(var o=1;o<arguments.length;o++){var t=null!=arguments[o]?arguments[o]:{};o%2?a(Object(t),!0).forEach((function(o){(0,i.default)(e,o,t[o])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):a(Object(t)).forEach((function(o){Object.defineProperty(e,o,Object.getOwnPropertyDescriptor(t,o))}))}return e}({},(0,t("26cb").mapGetters)(["token","userInfo"])),methods:{addForm:function(){var e=this;this.formLabel.push(this.fixedData),this.form.group_type.includes("团")&&this.formLabel.map((function(o,t){o.map((function(o,n){0!=t&&"radio"==o.type&&(e.formLabel[t]=e.formLabel[t].filter((function(e){return"radio"!=e.type})))}))})),console.log(this.formLabel)},getInfo:function(){var o=this;(0,r.sign_up_info)(this.form.project_id).then((function(t){if(0!=t.sign_info.length&&!o.isSign)return e.hideLoading(),e.showToast({title:"您已报名",icon:"none"}),void setTimeout((function(){e.navigateTo({url:"/pages/mine/myContest"})}),800);var n=t.com.get_com.require.splice(6);o.require_list=n;var i=t.com.get_com.require_img_list;o.require_img=i;var r=o.fixedData;n.map((function(e,o){r.push({label:e,type:"input",prop:"input"+o})})),o.form.group_type.includes("团")&&r.push({label:"职务",type:"radio",prop:"post"},{label:"团队名称",type:"input",prop:"team_name"}),i.map((function(e,o){r.push({label:e,type:"image",prop:"image"+o})})),o.form.group_type.includes("单")||o.formLabel.push(r),o.formLabel.push(r),o.form.group_type.includes("团")&&(console.log(o.formLabel),o.formLabel.map((function(e,t){e.map((function(e,n){console.log(t,e.type),0!=t&&"radio"==e.type&&(console.log(o.formLabel[t],222),o.formLabel[t]=o.formLabel[t].filter((function(e){return"radio"!=e.type})))}))}))),console.log(o.formLabel,888),e.hideLoading(),o.isSign&&(o.signArr=t.sign_info),o.form.sign[0]={name:o.userInfo.name,phone:o.userInfo.phone,card:o.userInfo.id_card}}))},handleFormChange:function(e,o){console.log(e,o),this.form.sign[o]=e},handleSubmit:function(){for(var o=this,t=0;t<=this.form.sign.length-1;t++){for(var n=[],i=0;i<=this.require_list.length-1;i++)n.push(this.form.sign[t]["input"+i]);""!=n&&(this.form.sign[t].customize=n.join(","))}console.log(this.require_list),console.log(this.form.sign);var r=this.form;console.log(this.form),r.group_type.includes("团")&&(r.is_confirm=0,r.sign.map((function(e,o){0!=o&&(e.post="0")})),e.getStorageSync("user_name")&&(r.sign[0].name=e.getStorageSync("user_name")),e.getStorageSync("user_id_card")&&(r.sign[0].card=e.getStorageSync("user_id_card")),e.getStorageSync("user_phone")&&(r.sign[0].phone=e.getStorageSync("user_phone"))),this.form.group_type.includes("单")&&((r=this.form.sign[0]||{}).project_id=this.form.project_id,r.com_id=this.form.com_id,r.group_type=this.form.group_type,console.log(r,44),e.getStorageSync("user_name")&&(r.name=e.getStorageSync("user_name")),e.getStorageSync("user_id_card")&&(r.card=e.getStorageSync("user_id_card")),e.getStorageSync("user_phone")&&(r.phone=e.getStorageSync("user_phone"))),this.form.group_type.includes("双")&&(console.log(r,66),e.getStorageSync("user_name")&&(r.sign[0].name=e.getStorageSync("user_name")),e.getStorageSync("user_phone")&&(r.sign[0].phone=e.getStorageSync("user_phone")),e.getStorageSync("user_id_card")&&(r.sign[0].card=e.getStorageSync("user_id_card")));for(var s=0;s<=this.form.sign.length-1;s++)for(var a=0;a<=this.require_img.length-1;a++){if(0!=this.require_img.length&&(""==this.form.sign[s]["image"+a]||null==this.form.sign[s]["image"+a]))return console.log(11),e.showToast({title:"请检查报名信息",icon:"none"}),void(this.formShow=!1);this.formShow=!0}for(var u=0;u<=this.form.sign.length-1;u++)for(var c=0;c<=this.require_list.length-1;c++){if(r.group_type.includes("团")&&(""==this.form.sign[u].team_name||null==this.form.sign[u].team_name))return e.showToast({title:"请检查报名信息",icon:"none"}),void(this.formShow=!1);if(0!=this.require_list.length&&(""==this.form.sign[u]["input"+c]||null==this.form.sign[u]["input"+c]))return console.log(11),e.showToast({title:"请检查报名信息",icon:"none"}),void(this.formShow=!1);this.formShow=!0}if(0!=this.formShow){if(this.form.group_type.includes("双")&&2!=this.form.sign.length)return e.showToast({title:"单人无法参赛",icon:"none"});if(this.form.group_type.includes("团")&&this.form.sign.length<2)return e.showToast({title:"单人无法参赛",icon:"none"});if(this.form.group_type.includes("团")&&(""==this.form.sign[0].post||null==this.form.sign[0].post))return e.showToast({title:"请检查报名信息",icon:"none"});console.log(this.form.sign,667),console.log(r,557),this.form.sign.map((function(t){""!=t.age&&null!=t.age&&""!=t.card&&null!=t.card&&""!=t.name&&null!=t.name&&""!=t.phone&&null!=t.phone&&""!==t.sex&&void 0!==t.sex||(console.log(22),console.log(t.name),e.showToast({title:"请检查报名信息",icon:"none"}),o.formShow=!1)})),console.log(this.formShow);var l=this;setTimeout((function(){l.formShow&&(l.disable=!0,l.pay(r))}),700)}},getInit:function(e){var o=this;(0,r.intPay)({order_no:e}).then((function(e){console.log(e),o.timer&&(clearInterval(o.timer),o.timer=null)}))},pay:function(o){var t=this;(0,r.sign_up)(o).then((function(n){var i={project_id:o.project_id};(0,s.wx_pay)(i).then((function(o){e.showLoading({title:"加载中",mask:!0});var n=0;t.timer=setInterval((function(){t.getInit(o.order_no),n+=3,console.log(n),n>=120&&(e.hideLoading(),clearInterval(t.timer),t.timer=null)}),3e3),e.requestPayment({timeStamp:o.timeStamp,nonceStr:o.nonceStr,package:o.package,signType:o.signType,paySign:o.paySign,success:function(o){e.hideLoading(),t.timer&&(clearInterval(t.timer),t.timer=null),e.showToast({title:"支付成功"});var n=e.getStorageSync("more_config");"1"==n.mall_id||"1"==n.train_id||"1"==n.venue_id?setTimeout((function(){e.redirectTo({url:"/pages/venueBook/myOrder"})}),1e3):setTimeout((function(){e.redirectTo({url:"/pages/mine/myOrder"})}),1e3)},fail:function(o){e.hideLoading(),t.timer&&(clearInterval(t.timer),t.timer=null),t.disable=!1,e.showModal({content:"支付失败,用户取消",showCancel:!1});var n=e.getStorageSync("more_config");n.mall_id||n.train_id||n.venue_id?setTimeout((function(){e.redirectTo({url:"/pages/venueBook/myOrder"})}),1e3):setTimeout((function(){e.redirectTo({url:"/pages/mine/myOrder"})}),1e3)}})}))})).catch((function(e){console.log(e,111),t.disable=!1}))}}};o.default=u}).call(this,t("543d").default)},c5d7:function(e,o,t){var n=t("3dff");t.n(n).a}},[["98f9","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/signup.js");
 		__wxRoute = 'pages/match/contest';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/contest.js';	define("pages/match/contest.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/contest"],{"22cf":function(n,e,t){t.r(e);var o=t("4bdb"),i=t("bd8b");for(var c in i)["default"].indexOf(c)<0&&function(n){t.d(e,n,(function(){return i[n]}))}(c);t("77ac");var a=t("f0c5"),u=Object(a.a)(i.default,o.b,o.c,!1,null,"23aa04a0",null,!1,o.a,void 0);e.default=u.exports},"42eb":function(n,e,t){(function(n){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var o=t("dc49"),i={components:{warwatch:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/warwatch")]).then(function(){return resolve(t("12d0"))}.bind(null,t)).catch(t.oe)},over:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/over")]).then(function(){return resolve(t("2fcd"))}.bind(null,t)).catch(t.oe)},signForm:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/signForm")]).then(function(){return resolve(t("8cf0"))}.bind(null,t)).catch(t.oe)},notstart:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/notstart")]).then(function(){return resolve(t("9f22"))}.bind(null,t)).catch(t.oe)},notice:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/notice")]).then(function(){return resolve(t("7829"))}.bind(null,t)).catch(t.oe)},popup:function(){t.e("components/popup").then(function(){return resolve(t("133c"))}.bind(null,t)).catch(t.oe)}},data:function(){return{list1:[{name:"赛事信息"},{name:"战表"},{name:"签表"},{name:"已结束"},{name:"未开始"}],tabId:0,titleName:"",comId:0,statusId:"",liveAddre:"",noticeObj:{},liveShow:!1,showNotice:!1,userToken:""}},onShareAppMessage:function(){var n={id:this.comId,status:this.statusId,name:this.titleName};return{path:"/pages/match/contest?detail="+JSON.stringify(n),title:this.titleName}},onShareTimeline:function(){return{title:this.titleName}},onLoad:function(e){this.userToken=n.getStorageSync("token"),this.userToken?this.list1=[{name:"战表"},{name:"签表"},{name:"已结束"},{name:"未开始"},{name:"赛事信息"}]:this.list1=[{name:"赛事信息"},{name:"战表"},{name:"签表"},{name:"已结束"},{name:"未开始"}];var t=JSON.parse(e.detail);t.tabId&&(this.tabId=t.tabId),this.comId=t.id,this.statusId=t.status,this.titleName=t.name,this.get_match_notice()},onShow:function(){},methods:{showBigImg:function(){var e=[];e.push(this.noticeObj.img),n.previewImage({current:0,urls:e})},close:function(){this.showNotice=!1},goben:function(){n.navigateTo({url:this.noticeObj.url})},livePage:function(n){this.liveAddre=n,this.liveShow=!0},goNativeindex:function(){n.navigateToMiniProgram({appId:this.noticeObj.appid,path:this.noticeObj.url,envVersion:"release",success:function(n){console.log("打开成功",n)},fail:function(n){console.log(n)}})},get_match_notice:function(){var n=this,e={com_id:this.comId};(0,o.get_match_notice)(e).then((function(e){e&&(n.noticeObj=e,n.showNotice=!0)}))},tabSwitch:function(n,e){this.tabId=n.index}}};e.default=i}).call(this,t("543d").default)},4721:function(n,e,t){(function(n,e){var o=t("4ea4");t("3a30"),o(t("66fd"));var i=o(t("22cf"));n.__webpack_require_UNI_MP_PLUGIN__=t,e(i.default)}).call(this,t("bc2e").default,t("543d").createPage)},"4bdb":function(n,e,t){t.d(e,"b",(function(){return i})),t.d(e,"c",(function(){return c})),t.d(e,"a",(function(){return o}));var o={uTabs:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-tabs/u-tabs")]).then(t.bind(null,"94e0"))},uPopup:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-popup/u-popup")]).then(t.bind(null,"946e"))}},i=function(){var n=this;n.$createElement;n._self._c,n._isMounted||(n.e0=function(e){n.showNotice=!1})},c=[]},"77ac":function(n,e,t){var o=t("d60c");t.n(o).a},bd8b:function(n,e,t){t.r(e);var o=t("42eb"),i=t.n(o);for(var c in o)["default"].indexOf(c)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(c);e.default=i.a},d60c:function(n,e,t){}},[["4721","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/contest.js");
 		__wxRoute = 'pages/match/summary';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/summary.js';	define("pages/match/summary.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/summary"],{"0954":function(n,e,t){t.d(e,"b",(function(){return i})),t.d(e,"c",(function(){return a})),t.d(e,"a",(function(){return o}));var o={uTabs:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-tabs/u-tabs")]).then(t.bind(null,"94e0"))},uPopup:function(){return Promise.all([t.e("common/vendor"),t.e("uni_modules/uview-ui/components/u-popup/u-popup")]).then(t.bind(null,"946e"))}},i=function(){var n=this;n.$createElement;n._self._c,n._isMounted||(n.e0=function(e){n.showNotice=!1})},a=[]},"2d97":function(n,e,t){(function(n){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var o=t("dc49"),i={components:{warwatch:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/warwatch")]).then(function(){return resolve(t("12d0"))}.bind(null,t)).catch(t.oe)},over:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/over")]).then(function(){return resolve(t("2fcd"))}.bind(null,t)).catch(t.oe)},signForm:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/signForm")]).then(function(){return resolve(t("8cf0"))}.bind(null,t)).catch(t.oe)},notstart:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/notstart")]).then(function(){return resolve(t("9f22"))}.bind(null,t)).catch(t.oe)},notice:function(){Promise.all([t.e("common/vendor"),t.e("pages/match/components/notice")]).then(function(){return resolve(t("7829"))}.bind(null,t)).catch(t.oe)},score:function(){t.e("pages/match/components/score").then(function(){return resolve(t("41c0"))}.bind(null,t)).catch(t.oe)}},data:function(){return{list1:[{name:"赛事信息"},{name:"签表"},{name:"成绩汇总"},{name:"技术统计"},{name:"战表"}],tabId:0,titleName:"",comId:"",statusId:"",liveAddre:"",noticeObj:{},liveShow:!1,showNotice:!1,userToken:"",source:""}},onShareAppMessage:function(){var n={id:this.comId,status:this.statusId,name:this.titleName};return{title:this.titleName,path:"/pages/match/summary?detail="+JSON.stringify(n)}},onShareTimeline:function(){return{title:this.titleName}},onLoad:function(e){this.userToken=n.getStorageSync("token"),this.userToken?this.list1=[{name:"签表"},{name:"成绩汇总"},{name:"技术统计"},{name:"战表"},{name:"赛事信息"}]:this.list1=[{name:"赛事信息"},{name:"签表"},{name:"成绩汇总"},{name:"技术统计"},{name:"战表"}],this.source=e.source;var t=JSON.parse(e.detail);this.comId=t.id,this.statusId=t.status,this.titleName=t.name,t.tabId&&(this.tabId=t.tabId),this.get_match_notice()},onShow:function(){var n=this;this.$refs.signForm&&this.$nextTick((function(){n.$refs.signForm.matchList()}))},methods:{showBigImg:function(){var e=[];e.push(this.noticeObj.img),n.previewImage({current:0,urls:e})},goben:function(){n.navigateTo({url:this.noticeObj.url})},livePage:function(n){this.liveAddre=n,this.liveShow=!0},goNativeindex:function(){n.navigateToMiniProgram({appId:noticeObj.appid,path:noticeObj.url,envVersion:"release",success:function(n){console.log("打开成功",n)},fail:function(n){console.log(n)}})},get_match_notice:function(){var n=this,e={com_id:this.comId};(0,o.get_match_notice)(e).then((function(e){n.noticeObj=e,n.showNotice=!0}))},tabSwitch:function(n,e){this.tabId=n.index}}};e.default=i}).call(this,t("543d").default)},4490:function(n,e,t){t.r(e);var o=t("0954"),i=t("dc69");for(var a in i)["default"].indexOf(a)<0&&function(n){t.d(e,n,(function(){return i[n]}))}(a);t("be16");var c=t("f0c5"),u=Object(c.a)(i.default,o.b,o.c,!1,null,"12d3d0a0",null,!1,o.a,void 0);e.default=u.exports},"910d":function(n,e,t){(function(n,e){var o=t("4ea4");t("3a30"),o(t("66fd"));var i=o(t("4490"));n.__webpack_require_UNI_MP_PLUGIN__=t,e(i.default)}).call(this,t("bc2e").default,t("543d").createPage)},be16:function(n,e,t){var o=t("d891");t.n(o).a},d891:function(n,e,t){},dc69:function(n,e,t){t.r(e);var o=t("2d97"),i=t.n(o);for(var a in o)["default"].indexOf(a)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(a);e.default=i.a}},[["910d","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/summary.js");
 		__wxRoute = 'pages/match/playinfo';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/playinfo.js';	define("pages/match/playinfo.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/playinfo"],{"04ea":function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var i=n("dc49"),a={data:function(){return{info:{},list:[],id:"",name:"",page:1,total:null,loading:!1,finished:!1,refreshing:!1,avatar:""}},onShareAppMessage:function(){var t={id:this.id,user_name:this.name};return{title:this.$store.getters.title,path:"/pages/match/playinfo?query="+JSON.stringify(t)}},onShareTimeline:function(){return{title:this.$store.getters.title}},onLoad:function(t){console.log(t);var e=JSON.parse(t.query);console.log(e),this.id=e.id,this.name=e.user_name,console.log(this.id)},onShow:function(){t.showLoading({title:"加载中",mask:!0}),this.getData(1)},methods:{getData:function(e){var n=this;e=e||this.page;var a={user_id:this.id,page:e,user_name:this.name};(0,i.user_attend_com_info)(a).then((function(i){if(console.log(i),n.loading=!1,n.total=i.total,n.avatar=i.avatar,1==e)n.list=i.list,n.finished=!0;else{if(n.list.length>i.total)return n.finished=!0;n.list=n.list.concat(i.list)}t.hideLoading()})).catch((function(t){}))}}};e.default=a}).call(this,n("543d").default)},1276:function(t,e,n){},"3c02":function(t,e,n){n.r(e);var i=n("04ea"),a=n.n(i);for(var o in i)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(o);e.default=a.a},"6e4b":function(t,e,n){(function(t,e){var i=n("4ea4");n("3a30"),i(n("66fd"));var a=i(n("9520"));t.__webpack_require_UNI_MP_PLUGIN__=n,e(a.default)}).call(this,n("bc2e").default,n("543d").createPage)},9520:function(t,e,n){n.r(e);var i=n("d79f"),a=n("3c02");for(var o in a)["default"].indexOf(o)<0&&function(t){n.d(e,t,(function(){return a[t]}))}(o);n("9991");var r=n("f0c5"),u=Object(r.a)(a.default,i.b,i.c,!1,null,"1ce9322d",null,!1,i.a,void 0);e.default=u.exports},9991:function(t,e,n){var i=n("1276");n.n(i).a},d79f:function(t,e,n){n.d(e,"b",(function(){return i})),n.d(e,"c",(function(){return a})),n.d(e,"a",(function(){}));var i=function(){this.$createElement;this._self._c},a=[]}},[["6e4b","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/playinfo.js");
 		__wxRoute = 'pages/match/have';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/have.js';	define("pages/match/have.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/have"],{1208:function(e,t,i){i.r(t);var n=i("bd2f"),a=i.n(n);for(var s in n)["default"].indexOf(s)<0&&function(e){i.d(t,e,(function(){return n[e]}))}(s);t.default=a.a},"705b":function(e,t,i){i.d(t,"b",(function(){return a})),i.d(t,"c",(function(){return s})),i.d(t,"a",(function(){return n}));var n={uPicker:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uview-ui/components/u-picker/u-picker")]).then(i.bind(null,"b6e2"))}},a=function(){var e=this,t=(e.$createElement,e._self._c,1==e.selected&&e.display?e.__map(e.realTimeList,(function(t,i){return{$orig:e.__get_orig(t),g0:t.left.user_a.indexOf(t.left.serve_user),g1:t.left.user_b.indexOf(t.left.serve_user)}})):null);e._isMounted||(e.e0=function(t){e.pickshow=!1},e.e1=function(t){e.pickshow=!1},e.e2=function(t){e.nameshow=!1},e.e3=function(t){e.nameshow=!1}),e.$mp.data=Object.assign({},{$root:{l0:t}})},s=[]},"93b0":function(e,t,i){},b21c:function(e,t,i){(function(e,t){var n=i("4ea4");i("3a30"),n(i("66fd"));var a=n(i("ffdb"));e.__webpack_require_UNI_MP_PLUGIN__=i,t(a.default)}).call(this,i("bc2e").default,i("543d").createPage)},bd2f:function(e,t,i){(function(e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var n=i("dc49"),a={components:{matchBattle:function(){Promise.all([i.e("common/vendor"),i.e("pages/match/components/matchdetail")]).then(function(){return resolve(i("bc57"))}.bind(null,i)).catch(i.oe)}},data:function(){return{namevalue:"全部",nameshow:!1,itemvalue:"第1盘",pickshow:!1,isShow:!1,currentid:0,vipres:{data:{vip_price:0},message:""},not_shadow:!0,titles:["技术统计","计分回看","选手详情"],selected:0,selecteds:0,battleList:[],group:"",name:"",match_date:"",com_id:null,aces:[],player:[{},{}],plate:0,disk:[],tabs:[],show:!0,userA:"",userB:"",list:[],realTimeList:[],display:null,liveStatus:!1,formalUrl:"",title:"",mark:0,pandect_id:0,form_url:"",detail:{},itemindex:""}},onShareAppMessage:function(){var e=this.detail;return{title:this.$store.getters.title,path:"/pages/match/have?query="+JSON.stringify(e)}},onShareTimeline:function(){return{title:this.$store.getters.title}},onLoad:function(e){this.detail=JSON.parse(e.query),console.log(this.detail),this.com_id=this.detail.com_id},onShow:function(){this.count(0),2==this.detail.type||2!=this.detail.bstatus&&4!=this.detail.bstatus||1!=this.detail.status||this.initWebSocket(this.com_id)},methods:{nameconfirm:function(e){this.namevalue=e.value[0],this.nameshow=!1,this.nameindex=e.indexs[0],this.selecteds=e.indexs[0],this.count(e.indexs[0])},pickerconfirm:function(e){this.itemvalue=e.value[0],this.pickshow=!1,this.itemindex=e.indexs[0],this.selecteds=e.indexs[0],this.realTime(e.indexs[0])},closepop:function(){this.isShow=!1},getLiveStatus:function(e){},initWebSocket:function(t){var i=this,n={mark:0,com_id:t,group_id:i.detail.group_id,match_data:"",pandect_id:i.detail.id,search:"",status:2,type:"details",globalExclusiveToken:e.$u.http.config.globalExclusiveToken};e.connectSocket({url:e.$u.http.config.socketURL}),e.onSocketOpen((function(t){console.log("连接开启"),e.sendSocketMessage({data:JSON.stringify(n)})})),e.onSocketMessage((function(t){var a=JSON.parse(t.data);"details"==a.type?(i.detail=a.gaming,i.count(),console.log(i.detail)):"ping"==a.type&&e.sendSocketMessage({data:JSON.stringify(n)})}))},count:function(t){var i=this;this.userA=this.detail.clash_info.name_a,this.userB=this.detail.clash_info.name_b;var a=this.detail.mark?this.detail.mark:0;null!=this.detail.clash_info.team_name_a&&(a=1);var s={pandect_id:this.detail.id,plate:this.selecteds,mark:a,user_id_a:this.detail.clash_info.user_id_a,sign_id_a:this.detail.clash_info.sign_id_a,user_id_b:this.detail.clash_info.user_id_b,sign_id_b:this.detail.clash_info.sign_id_b};(0,n.skill_stat)(s).then((function(t){if(""==t){console.log(i.detail.round_num),console.log(t),i.show=!1;for(var n=["全部"],a=0;a<i.detail.round_num.length;a++)n.push("第"+(a+1)+"盘");i.disk=[n],console.log(i.disk)}else{var s=["全部"];console.log(i.detail.round_num,123);for(var o=0;o<i.detail.round_num.length;o++)s.push("第"+(o+1)+"盘");i.disk=[s],i.show=!0,i.aces=t,e.hideLoading()}})).catch((function(e){}))},tabChoose:function(e){this.selected=e,2==e&&this.playerInfo(),1==e&&this.realTime(this.selecteds)},realTime:function(e){var t=this,i=this.detail.mark?this.detail.mark:0;null!=this.detail.clash_info.team_name_a&&(i=1);var a={pandect_id:this.detail.id,mark:i};(0,n.final_result)(a).then((function(i){console.log(i);for(var n=[],a=0;a<i.length;a++)n.push("第"+(a+1)+"盘");t.display=0!=i.length,t.tabs=[n],t.list=i,t.realTimeList=t.list[e]})).catch((function(e){}))},realTimeTabs:function(e){this.pickshow=!0},playerInfo:function(){var e=this;this.group=this.detail.group_id;var t={user_id_a:this.detail.clash_info.user_id_a,user_id_b:this.detail.clash_info.user_id_b,group_id:this.group};(0,n.player_details)(t).then((function(t){e.player=t,e.player[0].one_limit=e.detail.clash_info.one_limit_a,e.player[1].one_limit=e.detail.clash_info.one_limit_b,e.player[0].two_limit=e.detail.clash_info.two_limit_a,e.player[1].two_limit=e.detail.clash_info.two_limit_b,e.player[0].three_limit=e.detail.clash_info.three_limit_a,e.player[1].three_limit=e.detail.clash_info.three_limit_b})).catch((function(e){}))},disks:function(e){this.nameshow=!0}},onUnload:function(){e.closeSocket()}};t.default=a}).call(this,i("543d").default)},ce11:function(e,t,i){var n=i("93b0");i.n(n).a},ffdb:function(e,t,i){i.r(t);var n=i("705b"),a=i("1208");for(var s in a)["default"].indexOf(s)<0&&function(e){i.d(t,e,(function(){return a[e]}))}(s);i("ce11");var o=i("f0c5"),l=Object(o.a)(a.default,n.b,n.c,!1,null,"3d63ad6d",null,!1,n.a,void 0);t.default=l.exports}},[["b21c","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/have.js");
 		__wxRoute = 'pages/match/matchdeatilgoing';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/matchdeatilgoing.js';	define("pages/match/matchdeatilgoing.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/matchdeatilgoing"],{"053d":function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var o={components:{matchBattle:function(){Promise.all([n.e("common/vendor"),n.e("pages/match/components/matchgoing")]).then(function(){return resolve(n("174e"))}.bind(null,n)).catch(n.oe)}},data:function(){return{isShow:!1,currentid:0,vipres:{data:{vip_price:0},message:""},activeTab:2,com_id:"",battleList:[],signForm:[],websock:null,group:"",name:"",match_date:"",slide:[],roundList:[],group_list:[],keys:[],roundNum:0,type:null,form:[],indexs:"",loop:[],num:0,shows:!0,formshow:!0,tabList:["战表","进行中","已结束","未开始","签表"],status:[7,2,3,0,100],offset:0,noDate:!1,ongoingpage:0,ws:null,notice:!1,noticeConent:null,title:""}},onShareAppMessage:function(){return{title:this.$store.getters.title,path:"/pages/match/matchdeatilgoing?comId="+this.com_id}},onShareTimeline:function(){return{title:this.$store.getters.title}},onLoad:function(t){this.com_id=t.comId},onShow:function(){t.showLoading({title:"加载中",mask:!0}),this.initWebSocket(this.com_id),this.title=t.getStorageSync("title")},mounted:function(){},methods:{closepop:function(){this.isShow=!1},initWebSocket:function(e){var n=this,o={com_id:e,group_id:"",match_data:"",page:"",search:"",status:2,type:"gaming",globalExclusiveToken:t.$u.http.config.globalExclusiveToken};console.log(t.$u.http),t.connectSocket({url:t.$u.http.config.socketURL}),t.onSocketOpen((function(e){console.log("连接开启"),console.log(o),t.sendSocketMessage({data:JSON.stringify(o)})})),t.onSocketMessage((function(e){console.log(e);var i=JSON.parse(e.data);console.log(i),"gaming"==i.type?(n.battleList=i.gaming,console.log(n.battleList)):"ping"==i.type&&t.sendSocketMessage({data:JSON.stringify(o)})})),t.hideLoading()},scroll:function(){scrollTo(0,0)}},onUnload:function(){t.closeSocket()}};e.default=o}).call(this,n("543d").default)},1059:function(t,e,n){n.r(e);var o=n("053d"),i=n.n(o);for(var a in o)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return o[t]}))}(a);e.default=i.a},"114b":function(t,e,n){},7828:function(t,e,n){var o=n("114b");n.n(o).a},c051:function(t,e,n){n.d(e,"b",(function(){return o})),n.d(e,"c",(function(){return i})),n.d(e,"a",(function(){}));var o=function(){this.$createElement;var t=(this._self._c,this.battleList.length),e=this.battleList.length;this.$mp.data=Object.assign({},{$root:{g0:t,g1:e}})},i=[]},e297:function(t,e,n){n.r(e);var o=n("c051"),i=n("1059");for(var a in i)["default"].indexOf(a)<0&&function(t){n.d(e,t,(function(){return i[t]}))}(a);n("7828");var c=n("f0c5"),s=Object(c.a)(i.default,o.b,o.c,!1,null,"25bddffc",null,!1,o.a,void 0);e.default=s.exports},ff88:function(t,e,n){(function(t,e){var o=n("4ea4");n("3a30"),o(n("66fd"));var i=o(n("e297"));t.__webpack_require_UNI_MP_PLUGIN__=n,e(i.default)}).call(this,n("bc2e").default,n("543d").createPage)}},[["ff88","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/matchdeatilgoing.js");
 		__wxRoute = 'pages/match/teamForm';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/teamForm.js';	define("pages/match/teamForm.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/teamForm"],{"18d8":function(t,e,i){i.r(e);var n=i("f741"),s=i.n(n);for(var a in n)["default"].indexOf(a)<0&&function(t){i.d(e,t,(function(){return n[t]}))}(a);e.default=s.a},"627d":function(t,e,i){i.d(e,"b",(function(){return s})),i.d(e,"c",(function(){return a})),i.d(e,"a",(function(){return n}));var n={uButton:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uview-ui/components/u-button/u-button")]).then(i.bind(null,"c8d2"))}},s=function(){this.$createElement;this._self._c},a=[]},"8d48":function(t,e,i){var n=i("a014");i.n(n).a},"99f6":function(t,e,i){(function(t,e){var n=i("4ea4");i("3a30"),n(i("66fd"));var s=n(i("b160"));t.__webpack_require_UNI_MP_PLUGIN__=i,e(s.default)}).call(this,i("bc2e").default,i("543d").createPage)},a014:function(t,e,i){},b160:function(t,e,i){i.r(e);var n=i("627d"),s=i("18d8");for(var a in s)["default"].indexOf(a)<0&&function(t){i.d(e,t,(function(){return s[t]}))}(a);i("8d48");var r=i("f0c5"),o=Object(r.a)(s.default,n.b,n.c,!1,null,null,null,!1,n.a,void 0);e.default=o.exports},f741:function(t,e,i){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var n=i("dc49"),s={data:function(){return{isQuest:0,flag_lit:[],cunxIndex:"",parmsDats:[],formDats:[],currentId:"",fromDataList:[],temSignList:[],temSignLists:[],sel:[],selSinle:[],sigelList:[],tuanfrom:[],siglist:[],tuanchang:[],platoon_list:[],active:!1,svg:!1,isShowChild:0,tuanpush:[]}},methods:{canshu:function(){var e,i=this;if(!t.getStorageSync("detailArr"))return t.$u.toast("请返回重试"),void setTimeout((function(){t.navigateBack()}),800);e=JSON.parse(t.getStorageSync("detailArr")),this.tuanpush=e,this.tuanfrom=e.group_info,this.siglist=e.sign_list,this.siglist.forEach((function(t){Object.assign(t,{isSelected:!1})})),this.tuanchang=JSON.parse(e.group_info.team_list_set),this.tuanchang.map((function(t,e){t.sortIndex=e,t.siglist=JSON.parse(JSON.stringify(i.siglist))}));var n=this;e.platoon_list.map((function(e){e.tuanchang=n.tuanchang;for(var i=0;i<n.tuanchang.length;i++)t.removeStorageSync("submiKey"+e.id+"_"+i)})),this.platoon_list=JSON.parse(JSON.stringify(e.platoon_list)),this.currentId=this.platoon_list[0].id},tabFath:function(t,e){this.isShowChild==e?this.isShowChild=-1:this.isShowChild=e,this.currentId=t.id},tapname:function(e,i,n,s,a){var r=this;if(r.cunxIndex=a,e.platoon_id=s.id,e.team_field=s.field,e.childIndex=a,-1!=n.label.indexOf("单")){var o=n.siglist;e.isSelected?(o[i].isSelected=!1,r.selSinle=r.selSinle.filter((function(t){return t!=o[i]}))):(n.siglist.map((function(t){t.isSelected=!1})),e.isSelected=!0,e.typeTxt="男单",e.user_name=e.name,e.user_id=e.user_id+"",r.selSinle.push(e)),n.siglist=o,s.chiDoubleDatas=r.selSinle,s.chiSigelDatas=r.selSinle,r.fromDataList=[],r.fromDataList=r.selSinle.filter((function(t){return 1==t.isSelected}));var u=[];r.fromDataList.map((function(t){t.platoon_id==r.currentId&&(u.push(t),r.fromDataList=r.unique(u))}))}if(-1!=n.label.indexOf("双")){var l=n.siglist;e.isSelected?(l[i].isSelected=!1,r.sel=r.sel.filter((function(t){return t!=l[i]}))):(n.siglist.filter((function(t){return 1==t.isSelected})).length>=2&&l.some((function(t){if(1==t.isSelected)return t.isSelected=!1,!0})),e.isSelected=!0,l.map((function(t){t.isSelected&&r.sel.push(t)}))),n.siglist=l,s.chiDoubleDatas=r.sel;var c,f=[],d=[];l.filter((function(t){return t.platoon_id==r.currentId})).map((function(t){1==t.isSelected&&(f.push(t.name),d.push(t.user_id),c={typeTxt:"男双",isSelected:t.isSelected,childIndex:a,team_name:t.team_name,user_name:2==f.length?f.splice(0,2).join(","):4==f.length?f.splice(3,4).join(","):f.join(","),platoon_id:t.platoon_id,sign_id:t.sign_id,sex:t.sex,team_field:t.team_field,user_id:2==d.length?d.splice(0,2).join(","):4==d.length?d.splice(3,4).join(","):d.join(",")})})),r.flag_lit.push(a),t.setStorageSync("submiKey"+r.currentId+"_"+a,JSON.stringify(c))}},uniqArr:function(t){for(var e=[],i={},n=0;n<t.length;n++)i[t[n]]||(e.push(t[n]),i[t[n]]=1);return e},unique:function(t){var e=new Map;return t.filter((function(t){return!e.has(t.childIndex)&&e.set(t.childIndex,1)}))},sortKey:function(t,e){return t.sort((function(t,i){var n=t[e],s=i[e];return n<s?-1:n>s?1:0}))},submit:function(e,i){var s,a=this;a.formDats=[],a.parmsDats=[];var r=[];if(0!=a.platoon_list.length)for(var o=a.platoon_list[i],u=0;u<a.uniqArr(a.flag_lit).length;u++)console.log("submiKey"+o.id+"_"+a.uniqArr(a.flag_lit)[u]),a.formDats.push(JSON.parse(t.getStorageSync("submiKey"+o.id+"_"+a.uniqArr(a.flag_lit)[u])));if(a.parmsDats=Array.from(a.formDats.concat(a.fromDataList)),a.parmsDats=a.parmsDats.filter((function(t){return null!=t})),(r=a.parmsDats.filter((function(t){return e.id==t.platoon_id}))).length<a.platoon_list[0].tuanchang.length)return t.$u.toast("提交前请将数据勾选完整!");r.map((function(e){if(-1!=e.typeTxt.indexOf("双")){if(2!=e.user_id.split(",").length)return a.isQuest++,1==a.isQuest?t.$u.toast("第"+(e.childIndex+1)+"场男双至少选择2项!"):void(s=!1);s=!0}}));var l=[],c={};s&&(a.sortKey(r,"childIndex").map((function(t){c={platoon_id:t.platoon_id,team_field:t.childIndex+1,user_id:t.user_id,sign_id:t.sign_id,user_name:t.user_name,team_name:t.team_name},l.push(c)})),t.showModal({title:"提示",content:"请仔细确认出场名单！",success:function(e){e.confirm&&(0,n.submitTeamPlatoon)({team_platoon_list:l}).then((function(e){t.$u.toast("提交成功"),setTimeout((function(){a.isQuest=0}),250),setTimeout((function(){t.navigateBack()}),1500)}))}}))}},created:function(){this.canshu()}};e.default=s}).call(this,i("543d").default)}},[["99f6","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/teamForm.js");
 		__wxRoute = 'pages/match/instApply';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/instApply.js';	define("pages/match/instApply.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/instApply"],{8922:function(e,n,o){o.r(n);var t=o("c02f"),i=o.n(t);for(var u in t)["default"].indexOf(u)<0&&function(e){o.d(n,e,(function(){return t[e]}))}(u);n.default=i.a},a0ba:function(e,n,o){var t=o("fe88");o.n(t).a},b004:function(e,n,o){o.d(n,"b",(function(){return i})),o.d(n,"c",(function(){return u})),o.d(n,"a",(function(){return t}));var t={uNavbar:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-navbar/u-navbar")]).then(o.bind(null,"01f4"))},uIcon:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-icon/u-icon")]).then(o.bind(null,"6483"))},"u-Form":function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u--form/u--form")]).then(o.bind(null,"e44d"))},uFormItem:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-form-item/u-form-item")]).then(o.bind(null,"9328"))},"u-Input":function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u--input/u--input")]).then(o.bind(null,"c42f"))},"u-Textarea":function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u--textarea/u--textarea")]).then(o.bind(null,"1eb4"))},uUpload:function(){return Promise.all([o.e("common/vendor"),o.e("uni_modules/uview-ui/components/u-upload/u-upload")]).then(o.bind(null,"4f1f"))}},i=function(){this.$createElement;this._self._c},u=[]},c02f:function(e,n,o){(function(e){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0;var t=o("dc49"),i={components:{pickRegions:function(){Promise.all([o.e("common/vendor"),o.e("components/pick-regions/pick-regions")]).then(function(){return resolve(o("6e5d"))}.bind(null,o)).catch(o.oe)}},data:function(){return{adressShow:!1,region:"",fileList:[],fileList1:[],defaultRegion:[],defaultRegionCode:"",refereeString:"",educationString:"",userInfo:{name:"",major:"",major_phone:"",email:"",info:"",logo:"",prove:""},textRejected:"",userStatus:2,cardTypeShow:!1,cardType:[[{id:0,label:"身份证"},{id:1,label:"护照"}]],EducationalShow:!1,Educational:[["专科","本科","硕士","博士"]],refereeShow:!1,referee:[["国际级","国家级","一级","二级","三级"]],rules:{name:{type:"string",required:!0,message:"机构不能为空",trigger:["blur","change"]},major:{type:"string",required:!0,message:"负责人姓名不能为空",trigger:["blur","change"]},major_phone:{type:"string",required:!0,message:"负责人联系方式不能为空",trigger:["blur","change"]},info:{type:"string",required:!0,message:"机构简介不能为空",trigger:["blur","change"]},email:{type:"string",required:!0,message:"邮箱不能为空",trigger:["blur","change"]}}}},onShow:function(){},onLoad:function(){this.getReff()},onReady:function(){this.$refs.form1.setRules(this.rules)},methods:{deletePic:function(e){this.fileList.splice(0,1)},deletePic1:function(e){this.fileList1.splice(0,1)},afterRead:function(n){console.log(n);var o=this;e.uploadFile({url:e.$u.http.config.baseURL+"/mobile/v1/event/img",filePath:n.file.url,name:"file",formData:{user:"test"},success:function(e){200==JSON.parse(e.data).code&&(o.userInfo.prove=JSON.parse(e.data).data,o.fileList=[{url:o.userInfo.prove}])}})},afterRead1:function(n){console.log(n);var o=this;e.uploadFile({url:e.$u.http.config.baseURL+"/mobile/v1/event/img",filePath:n.file.url,name:"file",formData:{user:"test"},success:function(e){console.log(o.userInfo),console.log(JSON.parse(e.data).data),200==JSON.parse(e.data).code&&(o.userInfo.logo=JSON.parse(e.data).data,o.fileList1=[{url:o.userInfo.logo}])}})},submit:function(){var n=this;console.log(this.userInfo),this.$refs.form1.validate().then((function(o){e.showLoading({title:"正在提交"}),(0,t.instApply)(n.userInfo).then((function(n){e.$u.toast("提交成功"),setTimeout((function(){e.navigateBack()}),1500)}))})).catch((function(n){console.log(n),e.$u.toast(n[0].message)}))},open:function(n){this[n]=!0,e.hideKeyboard()},getReff:function(){var n=this;console.log(e.getStorageSync("token")),(0,t.instApplyInfo)(e.getStorageSync("token")).then((function(e){console.log(e),n.userInfo={name:"",major:"",major_phone:"",email:"",info:"",logo:"",prove:""},e&&(console.log("1111"),n.userInfo=e,n.textRejected=e.rejected,n.userStatus=e.status,e.prove&&n.fileList.push({url:e.prove}),e.logo&&n.fileList1.push({url:e.logo}))}))},cardTypeconfirm:function(e){this.userInfo.card_type=e.value[0].id,this.userInfo.card_type_name=e.value[0].label,this.cardTypeShow=!1},handleGetRegion:function(e){console.log(e),this.region=e[0].name+e[1].name+e[2].name,this.userInfo.province=e[0].name+e[1].name+e[2].name,console.log(this.userInfo)},refereeconfirm:function(e){console.log(e),this.userInfo.ref_grade=e.indexs[0],this.refereeString=e.value[0],this.refereeShow=!1},Educationalconfirm:function(e){console.log(e),this.userInfo.education=e.indexs[0],this.educationString=e.value[0],this.EducationalShow=!1},leftClick:function(){getCurrentPages().length,e.navigateBack()}}};n.default=i}).call(this,o("543d").default)},f49f:function(e,n,o){o.r(n);var t=o("b004"),i=o("8922");for(var u in i)["default"].indexOf(u)<0&&function(e){o.d(n,e,(function(){return i[e]}))}(u);o("a0ba");var r=o("f0c5"),a=Object(r.a)(i.default,t.b,t.c,!1,null,"9a4f7c78",null,!1,t.a,void 0);n.default=a.exports},f522:function(e,n,o){(function(e,n){var t=o("4ea4");o("3a30"),t(o("66fd"));var i=t(o("f49f"));e.__webpack_require_UNI_MP_PLUGIN__=o,n(i.default)}).call(this,o("bc2e").default,o("543d").createPage)},fe88:function(e,n,o){}},[["f522","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/match/instApply.js");
 		__wxRoute = 'pages/match/player';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/match/player.js';	define("pages/match/player.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";require("./common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/match/player"],{"11af":function(e,t,n){n.r(t);var a=n("b189"),o=n("76d0");for(var i in o)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(i);n("cc1e");var l=n("f0c5"),r=Object(l.a)(o.default,a.b,a.c,!1,null,"2234293b",null,!1,a.a,void 0);t.default=r.exports},"76d0":function(e,t,n){n.r(t);var a=n("cd15"),o=n.n(a);for(var i in a)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return a[e]}))}(i);t.default=o.a},b189:function(e,t,n){n.d(t,"b",(function(){return o})),n.d(t,"c",(function(){return i})),n.d(t,"a",(function(){return a}));var a={uIcon:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-icon/u-icon")]).then(n.bind(null,"6483"))},uEmpty:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-empty/u-empty")]).then(n.bind(null,"d9e0"))},uLoadmore:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-loadmore/u-loadmore")]).then(n.bind(null,"e069"))},uPicker:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-picker/u-picker")]).then(n.bind(null,"b6e2"))},uBackTop:function(){return Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-back-top/u-back-top")]).then(n.bind(null,"84df"))}},o=function(){var e=this,t=(e.$createElement,e._self._c,Number(e.nunForm.singles)),n=Number(e.nunForm.singles),a=Math.abs(e.nunForm.singles),o=Number(e.nunForm.doubles),i=Number(e.nunForm.doubles),l=Math.abs(e.nunForm.doubles),r=e.matchRecordListData.list.length,s=r>0?e.__map(e.matchRecordListData.list,(function(t,n){return{$orig:e.__get_orig(t),m4:t.level?Number(t.level_change):null,m5:t.level?Number(t.level_change):null,g3:t.level?Math.abs(t.level_change):null,m6:parseInt(t.win_field/t.total_field*100)}})):null,u=e.matchRecordListData.list.length;e.$mp.data=Object.assign({},{$root:{m0:t,m1:n,g0:a,m2:o,m3:i,g1:l,g2:r,l0:s,g4:u}})},i=[]},b9f0:function(e,t,n){},cc1e:function(e,t,n){var a=n("b9f0");n.n(a).a},cd15:function(e,t,n){(function(e){var a=n("4ea4"),o=n("7037");Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var i=a(n("2eee")),l=a(n("c973")),r=function(e,t){if(e&&e.__esModule)return e;if(null===e||"object"!==o(e)&&"function"!=typeof e)return{default:e};var n=function(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,n=new WeakMap;return function(e){return e?n:t}(e)}(t);if(n&&n.has(e))return n.get(e);var a={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var l in e)if("default"!==l&&Object.prototype.hasOwnProperty.call(e,l)){var r=i?Object.getOwnPropertyDescriptor(e,l):null;r&&(r.get||r.set)?Object.defineProperty(a,l,r):a[l]=e[l]}return a.default=e,n&&n.set(e,a),a}(n("7ccb")),s=n("1ffa");var u=null,c={components:{UBackTop:function(){Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-back-top/u-back-top")]).then(function(){return resolve(n("84df"))}.bind(null,n)).catch(n.oe)},ULoadmore:function(){Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-loadmore/u-loadmore")]).then(function(){return resolve(n("e069"))}.bind(null,n)).catch(n.oe)},UEmpty:function(){Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-empty/u-empty")]).then(function(){return resolve(n("d9e0"))}.bind(null,n)).catch(n.oe)},UPicker:function(){Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-picker/u-picker")]).then(function(){return resolve(n("b6e2"))}.bind(null,n)).catch(n.oe)},UIcon:function(){Promise.all([n.e("common/vendor"),n.e("uni_modules/uview-ui/components/u-icon/u-icon")]).then(function(){return resolve(n("6483"))}.bind(null,n)).catch(n.oe)},UniEcCanvas:function(){Promise.all([n.e("pages/match/common/vendor"),n.e("pages/match/components/uni-ec-canvas/uni-ec-canvas")]).then(function(){return resolve(n("6a8b"))}.bind(null,n)).catch(n.oe)}},data:function(){return{showCharts:!0,scrollTop:0,scrollIconStyle:{color:"#d2e9db"},playerId:0,playerName:"",title:"",typeData:[[{label:"单打",id:"1"},{label:"双打",id:"2"}]],levelTimeRangeConfig:{show:!1,options:[[{label:"近一个月",value:1},{label:"近三个月",value:2},{label:"近六个月",value:3}]]},ec:{lazyLoad:!0},option:{title:{text:""},tooltip:{trigger:"axis",axisPointer:{type:"line",axis:"x",label:{backgroundColor:"#000000"}}},grid:{left:"30rpx",right:"15rpx",top:"15rpx",bottom:"25rpx",containLabel:!1},xAxis:{type:"category",boundaryGap:!1,data:[],axisLine:{show:!1},axisTick:{show:!1},splitLine:{show:!1}},yAxis:{type:"value",inverse:!0,axisLine:{show:!1},axisTick:{show:!1},splitLine:{show:!0,lineStyle:{type:"dashed"}}},series:[{name:"等级",type:"line",smooth:!0,lineStyle:{color:"#EF5959"},data:[]}]},form:{},nunForm:{},type:"",showType:!1,ssType:"",type1:0,type2:1,year:2,levelChangeQueryParams:{type:1,typeLabel:"单打",yearType:1,yearTypeLabel:"近一个月"},matchTypeConfig:{numberShow:!1,typeShow:!1,typeOptions:[[{label:"联盟赛",value:1},{label:"非联盟赛",value:2}]],monthShow:!1,monthOptions:[[]],queryParams:{page:1,player_id:0,type:1,level_type:1,time:""},more:!0,moreStatus:"loadmore",selectedNumberLabel:"单打",selectedTypeLabel:"联盟赛",selectedMonthLabel:"比赛月份"},matchRecordListData:{total:0,list:[]}}},methods:{goToJane:function(t){e.setStorageSync("title",t.com_name),e.navigateTo({url:"/pages/jane/event?id="+t.com_id})},getInfo:function(){var e=this;(0,s.playerDetail)({id:this.playerId}).then((function(t){switch(e.form=t.row,e.form.ball_age){case"少于1年 (新手)":e.form.ball_age="< 1";break;case"大于20年":e.form.ball_age="> 20";break;default:e.form.ball_age=e.form.ball_age.replace(/年/g,"")}e.playerName=e.form.name}))},getNum:function(){var e=this;(0,s.join_match_record)({player_id:this.playerId,type:this.type1}).then((function(t){e.nunForm=t}))},getLevelChange:function(){var e=this;return(0,l.default)(i.default.mark((function t(){var n;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.option.xAxis.data=[],e.option.series[0].data=[],n=e,t.next=5,(0,s.level_change_list)({player_id:e.playerId,type:e.levelChangeQueryParams.type,year_type:e.levelChangeQueryParams.yearType}).then((function(e){var t=[];e.list.forEach((function(e){t=e.date.split("-"),n.option.xAxis.data.push(t[1]+"-"+t[2]),n.option.series[0].data.push(e.min_level)}))}));case 5:console.log(n.option.series[0].data),e.$nextTick((function(){e.$refs.refChartLevel.init(e.initChart)}));case 7:case"end":return t.stop()}}),t)})))()},handleJoinMatchList:function(){var e=this;this.matchTypeConfig.moreStatus="loading",this.matchTypeConfig.queryParams.player_id=this.playerId;var t=this;(0,s.join_match_list)(this.matchTypeConfig.queryParams).then((function(n){e.matchRecordListData.total=n.total,1===t.matchTypeConfig.queryParams.page?e.matchRecordListData.list=n.list:n.list.forEach((function(t){e.matchRecordListData.list.push(t)})),t.matchRecordListData.list.length<n.total?(t.matchTypeConfig.more=!0,t.matchTypeConfig.moreStatus="loadmore"):(t.matchTypeConfig.more=!1,t.matchTypeConfig.moreStatus="nomore")}))},changeType:function(e){this.type=e,this.showCharts=!1,this.showType=!0},confirm:function(e){switch(this.type){case 1:this.type1=e.value[0].id,this.ssType=e.value[0].label,this.getNum();break;case 2:this.levelChangeQueryParams.type=Number(e.value[0].id),this.levelChangeQueryParams.typeLabel=e.value[0].label,this.getLevelChange();break;case 3:this.matchTypeConfig.queryParams.type=Number(e.value[0].id),this.matchTypeConfig.selectedNumberLabel=e.value[0].label,this.handleJoinMatchList()}this.showType=!1,this.showCharts=!0},cancel:function(){this.showType=!1,this.showCharts=!0},handleOpenLevelTimeRangePopup:function(){this.levelTimeRangeConfig.show=!0,this.showCharts=!1},levelTimeRangeConfirm:function(e){this.levelChangeQueryParams.yearType=e.value[0].value,this.levelChangeQueryParams.yearTypeLabel=e.value[0].label,this.levelTimeRangeConfig.show=!1,this.showCharts=!0,this.getLevelChange()},levelTimeRangeCancel:function(){this.levelTimeRangeConfig.show=!1,this.showCharts=!0},handleOpenMatchTypePopup:function(){this.matchTypeConfig.typeShow=!0,this.showCharts=!1},matchTypeConfirm:function(e){this.matchTypeConfig.queryParams.level_type=e.value[0].value,this.matchTypeConfig.selectedTypeLabel=e.value[0].label,this.matchTypeConfig.typeShow=!1,this.showCharts=!0,this.handleJoinMatchList()},matchTypeCancel:function(){this.matchTypeConfig.typeShow=!1,this.showCharts=!0},handleOpenMatchMonthPopup:function(){this.matchTypeConfig.monthShow=!0,this.showCharts=!1},matchMonthConfirm:function(e){this.matchTypeConfig.queryParams.time=e.value[0].value,this.matchTypeConfig.selectedMonthLabel=""===e.value[0].value?"比赛月份":e.value[0].label,this.matchTypeConfig.monthShow=!1,this.showCharts=!0,this.handleJoinMatchList()},matchMonthCancel:function(){this.matchTypeConfig.monthShow=!1,this.showCharts=!0},initChart:function(e,t,n,a){return u=r.init(e,null,{width:t,height:n,devicePixelRatio:a}),e.setChart(u),u.setOption(this.option),u},initMonthOptions:function(){this.matchTypeConfig.monthOptions[0]=[{label:"全部",value:""}];for(var e=1;e<=12;e++)this.matchTypeConfig.monthOptions[0].push({label:e+"月",value:e})}},onShareAppMessage:function(){var e={id:this.playerId,user_name:this.playerName};return{title:this.$store.getters.title,path:"/pages/match/player?query="+JSON.stringify(e)}},onShareTimeline:function(){return{title:this.$store.getters.title}},onUnload:function(){u=null},onLoad:function(e){var t=JSON.parse(e.query);console.log("data",t),this.playerId=t.id,this.initMonthOptions(),this.getInfo(),this.getNum(),this.getLevelChange(),this.handleJoinMatchList()},onReachBottom:function(){this.matchTypeConfig.more&&(this.matchTypeConfig.queryParams.page++,this.handleJoinMatchList())},onPageScroll:function(e){this.scrollTop=e.scrollTop}};t.default=c}).call(this,n("543d").default)},f09a:function(e,t,n){(function(e,t){var a=n("4ea4");n("3a30"),a(n("66fd"));var o=a(n("11af"));e.__webpack_require_UNI_MP_PLUGIN__=n,t(o.default)}).call(this,n("bc2e").default,n("543d").createPage)}},[["f09a","common/runtime","common/vendor","pages/match/common/vendor"]]]); 
 			}); 	require("pages/match/player.js");
 	