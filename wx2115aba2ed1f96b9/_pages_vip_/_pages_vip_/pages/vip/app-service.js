/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx8=function(path,global){
if(typeof global === 'undefined') global={};if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
$gwx('init', global);
function _(a,b){if(typeof(b)!='undefined')a.children.push(b);}
function _v(k){if(typeof(k)!='undefined')return {tag:'virtual','wxKey':k,children:[]};return {tag:'virtual',children:[]};}
function _n(tag){$gwxc++;if($gwxc>=16000){throw 'Dom limit exceeded, please check if there\'s any mistake you\'ve made.'};return {tag:'wx-'+tag,attr:{},children:[],n:[],raw:{},generics:{}}}
function _p(a,b){b&&a.properities.push(b);}
function _s(scope,env,key){return typeof(scope[key])!='undefined'?scope[key]:env[key]}
function _wp(m){console.warn("WXMLRT_$gwx8:"+m)}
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
var z=__WXML_GLOBAL__.ops_set.$gwx8 || [];
function gz$gwx8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_1)return __WXML_GLOBAL__.ops_cached.$gwx8_1
__WXML_GLOBAL__.ops_cached.$gwx8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'base-page'])
Z([3,'backPage'])
Z([3,'rgba(255,255,255,1)'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'#000000'])
Z([3,'会员权益与服务说明'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z(z[8])
Z([3,'04fd034a-1'])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[3])
Z([3,'04fd034a-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_1);return __WXML_GLOBAL__.ops_cached.$gwx8_1
}
function gz$gwx8_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_2)return __WXML_GLOBAL__.ops_cached.$gwx8_2
__WXML_GLOBAL__.ops_cached.$gwx8_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'base-pages data-v-370a7a46'])
Z([[7],[3,'PageScrollTop']])
Z([3,'backPage'])
Z([3,'rgba(255,255,255,0)'])
Z([3,'__l'])
Z([3,'__e'])
Z([3,'#FFFFFF'])
Z([3,'会员中心'])
Z([3,'data-v-370a7a46'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^backPage']],[[4],[[5],[[4],[[5],[1,'backPage']]]]]]]]])
Z([1,true])
Z(z[10])
Z(z[10])
Z([3,'6456f7af-2'])
Z([3,'content-block data-v-370a7a46'])
Z([[2,'&&'],[[7],[3,'vipCardList']],[[2,'>'],[[6],[[7],[3,'vipCardList']],[3,'length']],[1,0]]])
Z([3,'cardIndex'])
Z([3,'cardItem'])
Z([[7],[3,'vipCardList']])
Z(z[16])
Z([[2,'&&'],[[6],[[7],[3,'cardItem']],[3,'ext']],[[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[6],[[7],[3,'cardItem']],[3,'ext']],[3,'isContract']],[1,null]],[[2,'=='],[[6],[[6],[[7],[3,'cardItem']],[3,'ext']],[3,'isContract']],[1,undefined]]],[[2,'=='],[[6],[[6],[[7],[3,'cardItem']],[3,'ext']],[3,'isContract']],[1,0]]],[[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'cardItem']],[3,'ext']],[3,'isContract']],[1,1]],[[7],[3,'abTestShow']]]]])
Z(z[5])
Z([[4],[[5],[[5],[[5],[1,'card-content']],[1,'data-v-370a7a46']],[[2,'?:'],[[2,'=='],[[7],[3,'selectCardIndex']],[[7],[3,'cardIndex']]],[1,'selected-card'],[1,'']]]])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'chooseVipCard']],[[4],[[5],[[5],[1,'$0']],[[7],[3,'cardIndex']]]]],[[4],[[5],[[4],[[5],[[4],[[5],[[5],[[5],[1,'vipCardList']],[1,'']],[[7],[3,'cardIndex']]]]]]]]]]]]]]]])
Z([[2,'&&'],[[6],[[7],[3,'cardItem']],[3,'ext']],[[6],[[6],[[7],[3,'cardItem']],[3,'ext']],[3,'activityContent']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'selectCardItem']],[[7],[3,'vipGiftList']]],[[6],[[7],[3,'vipGiftList']],[[6],[[6],[[7],[3,'selectCardItem']],[3,'ext']],[3,'goodsId']]]])
Z([[6],[[6],[[7],[3,'vipGiftList']],[[6],[[6],[[7],[3,'selectCardItem']],[3,'ext']],[3,'goodsId']]],[3,'timeLimit']])
Z([3,'key'])
Z([3,'item'])
Z([[6],[[7],[3,'$root']],[3,'l0']])
Z([[2,'=='],[[7],[3,'key']],[[6],[[6],[[7],[3,'selectCardItem']],[3,'ext']],[3,'goodsId']]])
Z(z[4])
Z(z[5])
Z(z[8])
Z(z[6])
Z([[4],[[5],[[4],[[5],[[5],[1,'^timeup']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'vipGiftTimeOut']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'selectCardItem.ext.goodsId']]]]]]]]]]])
Z([3,'12'])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'m0']])
Z([3,'#FFF'])
Z([3,'PingFangSC-Semibold, PingFang SC'])
Z([[2,'+'],[1,'6456f7af-3-'],[[7],[3,'key']]])
Z([[7],[3,'selectedEquityInfo']])
Z([[2,'||'],[[7],[3,'currentPhoneIsAndroid']],[[7],[3,'tabbarShowControllTag']]])
Z([3,'tab-bar-block data-v-370a7a46'])
Z([[7],[3,'realPriceInfo']])
Z([3,'text-block data-v-370a7a46'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'realPriceInfo']],[3,'discount_msg']],[[7],[3,'selectCardItem']]],[[6],[[7],[3,'selectCardItem']],[3,'ext']]],[[2,'!='],[[6],[[6],[[7],[3,'selectCardItem']],[3,'ext']],[3,'isContract']],[1,1]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'selectCardItem']],[[6],[[7],[3,'selectCardItem']],[3,'ext']]],[[2,'=='],[[6],[[6],[[7],[3,'selectCardItem']],[3,'ext']],[3,'isContract']],[1,1]]])
Z([[7],[3,'showAdsPopup']])
Z([[6],[[7],[3,'vipAdsPopupInfo']],[3,'pic']])
Z([[6],[[7],[3,'vipAdsPopupInfo']],[3,'url']])
Z(z[4])
Z(z[5])
Z(z[5])
Z(z[8])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^clickAdsPic']],[[4],[[5],[[4],[[5],[[5],[[5],[1,'clickAdsPic']],[[4],[[5],[1,'$0']]]],[[4],[[5],[1,'vipAdsPopupInfo.url']]]]]]]]]],[[4],[[5],[[5],[1,'^closePopup']],[[4],[[5],[[4],[[5],[1,'closeAdsPopup']]]]]]]]])
Z([3,'6456f7af-4'])
Z([[7],[3,'showVipCoupon']])
Z(z[4])
Z(z[5])
Z(z[8])
Z([[7],[3,'sendCouponInfo']])
Z([[4],[[5],[[4],[[5],[[5],[1,'^closeModal']],[[4],[[5],[[4],[[5],[1,'closeVipCouponModal']]]]]]]]])
Z([3,'6456f7af-5'])
Z([[7],[3,'showBackVipGiftPupop']])
Z(z[4])
Z(z[5])
Z(z[5])
Z([[6],[[7],[3,'vipBackPopupInfo']],[3,'buttonLeftText']])
Z([[6],[[7],[3,'vipBackPopupInfo']],[3,'buttonRightText']])
Z(z[8])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^clickRightButton']],[[4],[[5],[[4],[[5],[1,'clickRightButton']]]]]]]],[[4],[[5],[[5],[1,'^clickLeftButton']],[[4],[[5],[[4],[[5],[1,'clickLeftButton']]]]]]]]])
Z([[6],[[7],[3,'vipBackPopupInfo']],[3,'image']])
Z([3,'2'])
Z([3,'6456f7af-6'])
Z([[7],[3,'showVipGiftPupop']])
Z(z[4])
Z(z[5])
Z(z[5])
Z([[6],[[7],[3,'vipGiftPupopInfo']],[3,'text']])
Z(z[8])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^closeVipGiftPopup']],[[4],[[5],[[4],[[5],[1,'closeVipGiftPopup']]]]]]]],[[4],[[5],[[5],[1,'^clickCenterBottom']],[[4],[[5],[[4],[[5],[1,'clickCenterBottom']]]]]]]]])
Z([[6],[[7],[3,'vipGiftPupopInfo']],[3,'image']])
Z([3,'1'])
Z([3,'6456f7af-7'])
Z([[7],[3,'showLoginModal']])
Z(z[4])
Z(z[5])
Z(z[5])
Z(z[5])
Z(z[5])
Z(z[8])
Z([[4],[[5],[[5],[[5],[[5],[[4],[[5],[[5],[1,'^loginMarkLoginSuccess']],[[4],[[5],[[4],[[5],[1,'loginSuccessForLoginMark']]]]]]]],[[4],[[5],[[5],[1,'^loginMarkLoginFail']],[[4],[[5],[[4],[[5],[1,'loginMarkForLoginFail']]]]]]]],[[4],[[5],[[5],[1,'^closeLoginMarkModal']],[[4],[[5],[[4],[[5],[1,'closeLoginMarkModal']]]]]]]],[[4],[[5],[[5],[1,'^reserveForm']],[[4],[[5],[[4],[[5],[1,'reserveLive']]]]]]]]])
Z([3,'6456f7af-8'])
Z([[7],[3,'privacyConfirmModalShow']])
Z(z[4])
Z(z[8])
Z([3,'6456f7af-9'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_2);return __WXML_GLOBAL__.ops_cached.$gwx8_2
}
__WXML_GLOBAL__.ops_set.$gwx8=z;
__WXML_GLOBAL__.ops_init.$gwx8=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/vip/desc.wxml','./pages/vip/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var oD=_mz(z,'header-bar',['backName',1,'backgroundColor',1,'bind:__l',2,'bind:backPage',3,'centerColor',4,'centerText',5,'data-event-opts',6,'isSearchBox',7,'isShowBack',8,'vueId',9],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'privacy-confirm',['bind:__l',12,'vueId',1],[],e,s,gg)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx8_2()
var hG=_n('view')
_rz(z,hG,'class',0,e,s,gg)
var bO=_mz(z,'header-bar',['PageScrollTop',1,'backName',1,'backgroundColor',2,'bind:__l',3,'bind:backPage',4,'centerColor',5,'centerText',6,'class',7,'data-event-opts',8,'isSearchBox',9,'isShowBack',10,'showWhiteBack',11,'vueId',12],[],e,s,gg)
_(hG,bO)
var oP=_n('view')
_rz(z,oP,'class',14,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,15,e,s,gg)){xQ.wxVkey=1
var cT=_v()
_(xQ,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_v()
_(oX,aZ)
if(_oz(z,20,cW,oV,gg)){aZ.wxVkey=1
var t1=_mz(z,'view',['catchtap',21,'class',1,'data-event-opts',2],[],cW,oV,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,24,cW,oV,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
_(aZ,t1)
}
aZ.wxXCkey=1
return oX
}
cT.wxXCkey=2
_2z(z,18,hU,e,s,gg,cT,'cardItem','cardIndex','cardIndex')
}
var oR=_v()
_(oP,oR)
if(_oz(z,25,e,s,gg)){oR.wxVkey=1
var b3=_v()
_(oR,b3)
if(_oz(z,26,e,s,gg)){b3.wxVkey=1
var o4=_v()
_(b3,o4)
var x5=function(f7,o6,c8,gg){
var o0=_v()
_(c8,o0)
if(_oz(z,30,f7,o6,gg)){o0.wxVkey=1
var cAB=_mz(z,'uni-countdown',['bind:__l',31,'bind:timeup',1,'class',2,'color',3,'data-event-opts',4,'fontSize',5,'isCloseTimeStyle',6,'second',7,'splitorColor',8,'timeStyleFontfamily',9,'vueId',10],[],f7,o6,gg)
_(o0,cAB)
}
o0.wxXCkey=1
o0.wxXCkey=3
return c8
}
o4.wxXCkey=4
_2z(z,29,x5,e,s,gg,o4,'item','key','')
}
b3.wxXCkey=1
b3.wxXCkey=3
}
var fS=_v()
_(oP,fS)
if(_oz(z,42,e,s,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
oR.wxXCkey=3
fS.wxXCkey=1
_(hG,oP)
var oH=_v()
_(hG,oH)
if(_oz(z,43,e,s,gg)){oH.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',44,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,45,e,s,gg)){lCB.wxVkey=1
var aDB=_n('view')
_rz(z,aDB,'class',46,e,s,gg)
var tEB=_v()
_(aDB,tEB)
if(_oz(z,47,e,s,gg)){tEB.wxVkey=1
}
var eFB=_v()
_(aDB,eFB)
if(_oz(z,48,e,s,gg)){eFB.wxVkey=1
}
tEB.wxXCkey=1
eFB.wxXCkey=1
_(lCB,aDB)
}
else{lCB.wxVkey=2
}
lCB.wxXCkey=1
_(oH,oBB)
}
var cI=_v()
_(hG,cI)
if(_oz(z,49,e,s,gg)){cI.wxVkey=1
var bGB=_mz(z,'ads-popup',['adsPic',50,'adsUrl',1,'bind:__l',2,'bind:clickAdsPic',3,'bind:closePopup',4,'class',5,'data-event-opts',6,'vueId',7],[],e,s,gg)
_(cI,bGB)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,58,e,s,gg)){oJ.wxVkey=1
var oHB=_mz(z,'vip-coupon-modal',['bind:__l',59,'bind:closeModal',1,'class',2,'couponInfo',3,'data-event-opts',4,'vueId',5],[],e,s,gg)
_(oJ,oHB)
}
var lK=_v()
_(hG,lK)
if(_oz(z,65,e,s,gg)){lK.wxVkey=1
var xIB=_mz(z,'vip-gift-popup',['bind:__l',66,'bind:clickLeftButton',1,'bind:clickRightButton',2,'buttonLeftText',3,'buttonRightText',4,'class',5,'data-event-opts',6,'imageUrl',7,'type',8,'vueId',9],[],e,s,gg)
_(lK,xIB)
}
var aL=_v()
_(hG,aL)
if(_oz(z,76,e,s,gg)){aL.wxVkey=1
var oJB=_mz(z,'vip-gift-popup',['bind:__l',77,'bind:clickCenterBottom',1,'bind:closeVipGiftPopup',2,'buttonText',3,'class',4,'data-event-opts',5,'imageUrl',6,'type',7,'vueId',8],[],e,s,gg)
_(aL,oJB)
}
var tM=_v()
_(hG,tM)
if(_oz(z,86,e,s,gg)){tM.wxVkey=1
var fKB=_mz(z,'login-modal',['bind:__l',87,'bind:closeLoginMarkModal',1,'bind:loginMarkLoginFail',2,'bind:loginMarkLoginSuccess',3,'bind:reserveForm',4,'class',5,'data-event-opts',6,'vueId',7],[],e,s,gg)
_(tM,fKB)
}
var eN=_v()
_(hG,eN)
if(_oz(z,95,e,s,gg)){eN.wxVkey=1
var cLB=_mz(z,'privacy-confirm',['bind:__l',96,'class',1,'vueId',2],[],e,s,gg)
_(eN,cLB)
}
oH.wxXCkey=1
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
_(r,hG)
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
	__wxAppCode__['pages/vip/desc.json'] = {"backgroundColorTop":"#63667A","backgroundColorBottom":"#63667A","usingComponents":{"header-bar":"/components/common/header/header-bar","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vip/desc.wxml'] = [$gwx8, './pages/vip/desc.wxml'];else __wxAppCode__['pages/vip/desc.wxml'] = $gwx8( './pages/vip/desc.wxml' );
		__wxAppCode__['pages/vip/index.json'] = {"backgroundColorTop":"#63667A","backgroundColorBottom":"#63667A","usingComponents":{"uni-countdown":"/uni_modules/uni-countdown/components/uni-countdown/uni-countdown","header-bar":"/components/common/header/header-bar","vip-coupon-modal":"/components/modal/vip-coupon-modal","ads-popup":"/components/common/ads-popup/ads-popup","vip-gift-popup":"/components/common/vip-gift-popup/vip-gift-popup","login-modal":"/components/wx-login-components/login-model/model","mescroll-body":"/components/common/mescroll-uni/mescroll-body","mescroll-uni":"/components/common/mescroll-uni/mescroll-uni","privacy-confirm":"/components/privacy-components/privacy-confirm/privacy-confirm"}};
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vip/index.wxml'] = [$gwx8, './pages/vip/index.wxml'];else __wxAppCode__['pages/vip/index.wxml'] = $gwx8( './pages/vip/index.wxml' );
	
	__wxRoute = 'pages/vip/index';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/vip/index.js';	define("pages/vip/index.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/vip/index"],{"07c6":function(t,o,i){i.r(o);var e=i("4d32"),n=i("5120");for(var a in n)"default"!==a&&function(t){i.d(o,t,(function(){return n[t]}))}(a);i("913c"),i("38fd");var s=i("f0c5"),p=Object(s.a)(n.default,e.b,e.c,!1,null,"370a7a46",null,!1,e.a,void 0);o.default=p.exports},"26e0":function(t,o,i){},"38fd":function(t,o,i){var e=i("6ae9");i.n(e).a},"4d32":function(t,o,i){i.d(o,"b",(function(){return n})),i.d(o,"c",(function(){return a})),i.d(o,"a",(function(){return e}));var e={uniCountdown:function(){return Promise.all([i.e("common/vendor"),i.e("uni_modules/uni-countdown/components/uni-countdown/uni-countdown")]).then(i.bind(null,"5796"))}},n=function(){var t=this,o=(t.$createElement,t._self._c,t.selectCardItem&&t.vipGiftList&&t.vipGiftList[t.selectCardItem.ext.goodsId]&&t.vipGiftList[t.selectCardItem.ext.goodsId].timeLimit?t.__map(t.vipGiftList,(function(o,i){return{$orig:t.__get_orig(o),m0:i==t.selectCardItem.ext.goodsId?t.formToTimestamp(t.vipGiftList[t.selectCardItem.ext.goodsId].dateline):null}})):null),i=(t.currentPhoneIsAndroid||t.tabbarShowControllTag)&&t.realPriceInfo?t._f("intPrice")(t.realPriceInfo.showPrice):null,e=(t.currentPhoneIsAndroid||t.tabbarShowControllTag)&&t.realPriceInfo?t._f("pointPrice")(t.realPriceInfo.showPrice):null;t.$mp.data=Object.assign({},{$root:{l0:o,f0:i,f1:e}})},a=[]},5120:function(t,o,i){i.r(o);var e=i("d6dc"),n=i.n(e);for(var a in e)"default"!==a&&function(t){i.d(o,t,(function(){return e[t]}))}(a);o.default=n.a},"6ae9":function(t,o,i){},"913c":function(t,o,i){var e=i("26e0");i.n(e).a},d6dc:function(t,o,i){(function(t){Object.defineProperty(o,"__esModule",{value:!0}),o.default=void 0;var e=u(i("0fad")),n=u(i("11ca")),a=u(i("1c03")),s=u(i("a6cf")),p=i("32f2"),l=i("e4cc"),r=u(i("2946"));function u(t){return t&&t.__esModule?t:{default:t}}function c(t,o){var i;if("undefined"==typeof Symbol||null==t[Symbol.iterator]){if(Array.isArray(t)||(i=function(t,o){if(t){if("string"==typeof t)return d(t,o);var i=Object.prototype.toString.call(t).slice(8,-1);return"Object"===i&&t.constructor&&(i=t.constructor.name),"Map"===i||"Set"===i?Array.from(t):"Arguments"===i||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(i)?d(t,o):void 0}}(t))||o&&t&&"number"==typeof t.length){i&&(t=i);var e=0,n=function(){};return{s:n,n:function(){return e>=t.length?{done:!0}:{done:!1,value:t[e++]}},e:function(t){throw t},f:n}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var a,s=!0,p=!1;return{s:function(){i=t[Symbol.iterator]()},n:function(){var t=i.next();return s=t.done,t},e:function(t){p=!0,a=t},f:function(){try{s||null==i.return||i.return()}finally{if(p)throw a}}}}function d(t,o){(null==o||o>t.length)&&(o=t.length);for(var i=0,e=new Array(o);i<o;i++)e[i]=t[i];return e}var f={components:{headerBar:function(){Promise.all([i.e("common/vendor"),i.e("components/common/header/header-bar")]).then(function(){return resolve(i("8bfc"))}.bind(null,i)).catch(i.oe)},vipCouponModal:function(){i.e("components/modal/vip-coupon-modal").then(function(){return resolve(i("3648"))}.bind(null,i)).catch(i.oe)},adsPopup:function(){i.e("components/common/ads-popup/ads-popup").then(function(){return resolve(i("b8d8"))}.bind(null,i)).catch(i.oe)},vipGiftPopup:function(){i.e("components/common/vip-gift-popup/vip-gift-popup").then(function(){return resolve(i("bb97"))}.bind(null,i)).catch(i.oe)}},data:function(){return{abTestShow:!1,userStayTimer:null,isGetVipGift:!1,vipBackPopupInfo:null,showBackVipGiftPupop:!1,showVipGiftPupop:!1,vipGiftPupopInfo:null,isShowCountDown:!0,showAdsPopup:!1,useBalanceTag:!0,PageScrollTop:0,userInfo:null,urlSelectedTab:null,initSelectCardTag:!1,selectCardIndex:0,selectCardItem:null,vipCardList:null,equityList:null,selectedEquityInfo:null,iPhoneBottomAreaStyle:null,realPriceInfo:null,openVipTag:!1,vipInfo:null,vipIndexTitle:null,vipIndexDesc:null,isShowBalance:null,shareInfo:null,showVipCoupon:!1,vipAdsPopupInfo:null,sendCouponInfo:null,runSendActivityCoupon:!1,vipAdsPopupShow:null,delVipGoodsIdList:[],vipGiftList:{},selectVipGiftList:null,config:null,countDownSecond:0,today:"",vipList:null,miniVipList:null,toVipCardViewId:null,buyNowWay:null,buyNowUtmSourceVal:null,currentPhoneIsAndroid:null,tabbarShowControllTag:!1}},onLoad:function(t){getApp().globalData.abTestConfig?(this.abTestShow="gift"==getApp().globalData.abTestConfig,console.log("this.abTestShow",this.abTestShow)):this.getABTest(),t&&t.utm_source&&(this.buyNowUtmSourceVal=t.utm_source),console.log("vipindex onLoad run :",t,this.buyNowUtmSourceVal),this.today=this.getTodayTime(),t&&t.selectedTab&&(this.selectCardIndex=t.selectedTab,this.urlSelectedTab=t.selectedTab),t&&t.buyNowWay&&(this.buyNowWay=t.buyNowWay),getApp().globalData.vipSiteDefault=t.vipSite?parseInt(t.vipSite):0,this.iPhoneBottomAreaStyle=getApp().globalData.iPhoneBottomArea?"padding-bottom:"+getApp().globalData.iPhoneBottomArea+"px !important;":"",getApp().globalData.username&&this.enterPageReport(),this.currentPhoneIsAndroid=!(!getApp().globalData.systemInfo||"android"!=getApp().globalData.systemInfo.platform),this.tabbarShowControllTag=!(!getApp().globalData.communityConfigInfo||!getApp().globalData.communityConfigInfo.communityMiniVipPageTabbarShow)},onShow:function(){this.loadUserVipInfoSuccess(),this.userStayTimeCount(),console.log(getApp().globalData.systemInfo.platform),console.log(getApp().globalData.systemInfo&&"android"===getApp().globalData.systemInfo.platform),this.isShowBalance=!(!getApp().globalData.systemInfo||"android"!==getApp().globalData.systemInfo.platform),console.log(this.isShowBalance),this.getConfig(),this.initData(),this.sendActivityCoupon()},onPageScroll:function(t){this.PageScrollTop=+t.scrollTop},onShareAppMessage:function(t){return{title:this.shareInfo&&this.shareInfo.title?this.shareInfo.title:"买会员享福利，签到金翻倍领",imageUrl:this.shareInfo&&this.shareInfo.imageUrl?this.shareInfo.imageUrl:""}},filters:{intPrice:function(t){return t&&t>0&&-1!=t.indexOf(".")?t.split(".")[0]:"0"},pointPrice:function(t){return t&&t>0&&-1!=t.indexOf(".")?"."+t.split(".")[1]:".00"},dealPoint:function(t){return t?Number(t):"0"}},onUnload:function(){this.userStayTimer&&(clearInterval(this.userStayTimer),this.userStayTimer=null)},methods:{getABTest:function(){var t=this;getApp().globalData.userOpenId&&getApp().globalData.communityConfigInfo&&(0!=getApp().globalData.communityConfigInfo.abTestVipIndexBuyMonthOpen&&1!=getApp().globalData.communityConfigInfo.abTestVipIndexBuyMonthOpen?r.default.getABTestConfig({data:{id:243,urn:getApp().globalData.userOpenId},header:{}}).then((function(o){null!=o&&200===o.code&&o.data&&(getApp().globalData.abTestConfig=o.data.treatment,t.abTestShow="autoBuy"==o.data.treatment,console.log("abTestShow",t.abTestShow,o.data.treatment))})).catch((function(t){console.log("err========"),console.log(t)})):this.abTestShow=getApp().globalData.communityConfigInfo.abTestVipIndexBuyMonthOpen)},loadUserVipInfoSuccess:function(){this.vipInfo=getApp().globalData.userVipInfo},getTodayTime:function(){return(0,l.formatTime)(Date.now())},setVipBackPopuoTime:function(){console.log("setVipBackPopuoTime",this.today),t.setStorageSync("vipBackPopupTime",this.today)},getVipBackPopuoTime:function(){return t.getStorageSync("vipBackPopupTime")},setVipGiftPopuoTime:function(){console.log("setVipGiftPopuoTime",this.today),t.setStorageSync("vipGiftPopupTime",this.today)},getVipGiftPopuoTime:function(){return t.getStorageSync("vipGiftPopupTime")},userStayTimeCount:function(){var t=this;this.userStayTimer=setTimeout((function(){t.vipInfo&&t.vipInfo.isVip?t.showVipGiftPupop=!1:t.vipGiftPupopInfo&&t.vipGiftPupopInfo.isShow&&t.today>t.getVipGiftPopuoTime()?(t.$csdn.report(t.$reportEventList.mVipVipCardGiftPopup,{},t),t.showVipGiftPupop=!0,t.setVipGiftPopuoTime()):t.showVipGiftPupop=!1}),26e3)},clickRightButton:function(){this.$csdn.report(this.$reportEventList.mVipVipCardSaveClick,{a_vip_region:1},this),this.showBackVipGiftPupop=!1},clickLeftButton:function(){this.$csdn.report(this.$reportEventList.mVipVipCardSaveClick,{a_vip_region:0},this),this.$csdn.back()},closeVipGiftPopup:function(){this.$csdn.report(this.$reportEventList.mVipVipCardGiftClick,{a_vip_region:0},this),this.showVipGiftPupop=!1,this.isGetVipGift=!0,this.initSelectCardTag=!1,this.dealwithVipGoodsList(this.miniVipList,this.vipGiftPupopInfo.newGoodsId)},clickCenterBottom:function(){this.$csdn.report(this.$reportEventList.mVipVipCardGiftClick,{a_vip_region:1},this),this.showVipGiftPupop=!1,this.isGetVipGift=!0,this.initSelectCardTag=!1,this.dealwithVipGoodsList(this.miniVipList,this.vipGiftPupopInfo.newGoodsId)},vipGiftTimeOut:function(t){this.vipGiftList[t]=null,this.selectVipGiftList=null},formToTimestamp:function(t){"ios"==getApp().globalData.clientPlatform&&(t=t.replace(/-/g,"/"));var o=new Date(t).getTime(),i=(new Date).getTime(),e=parseInt((o-i)/1e3);return e>0?e:0},jumpToGiftDetail:function(t){this.$csdn.thirdJump(t)},clickAdsPic:function(t){this.showAdsPopup=!1,getApp().globalData.showAdsPopup=!1,0!==t.length&&this.$csdn.thirdJump(t)},closeAdsPopup:function(){this.showAdsPopup=!1,getApp().globalData.showAdsPopup=!1},enterPageReport:function(){getApp().globalData.username&&this.$csdn.report(this.$reportEventList.mVipVipCardEnter,{},this)},filterGoodsName:function(t){return t?-1!=t.indexOf("(")?t.split("(")[0]:-1==t.indexOf("：")&&-1==t.indexOf(":")?t:-1!=t.indexOf("：")?t.split("：")[0]:t.split(":")[0]:""},loginMarkLoginSuccess:function(){this.autoLoginSuccess()},autoLoginSuccess:function(){console.log(" autoLoginSuccess run => ",getApp().globalData.userInfo),getApp().globalData.userInfo&&(this.userInfo=getApp().globalData.userInfo,this.getGoodsPriceInfo(),this.enterPageReport(),this.sendActivityCoupon(),this.getABTest())},backPage:function(){if(console.log("getVipBackPopuoTime1",this.getVipBackPopuoTime()),this.vipBackPopupInfo&&this.vipBackPopupInfo.isShow&&this.today>this.getVipBackPopuoTime()){if(this.vipInfo&&!this.vipInfo.isVip)return console.log("getVipBackPopuoTime2",this.getVipBackPopuoTime()),this.$csdn.report(this.$reportEventList.mVipVipCardSavePopup,{},this),this.showBackVipGiftPupop=!0,void this.setVipBackPopuoTime();this.showBackVipGiftPupop=!1,this.$csdn.back()}else this.$csdn.back()},chooseVipCard:function(t,o){this.isShowCountDown=!1,this.selectCardIndex=o,this.selectCardItem=t,this.toVipCardViewId="vipCardView"+t.ext.goodsId,this.getGoodsPriceInfo(),this.getGoodsEquity(this.selectCardItem.ext.rightsGoodsId),this.$csdn.report(this.$reportEventList.mVipVipCardClick,{a_vip_region:0,a_vip_goods:parseInt(this.selectCardItem.ext.goodsId)},this),this.isShowCountDown=!0},chooseUseBalance:function(){this.useBalanceTag=!this.useBalanceTag,this.calcUserBalancePrice()},calcUserBalancePrice:function(){this.useBalanceTag?this.realPriceInfo.showPrice=(this.realPriceInfo.new_price-this.realPriceInfo.available_amount).toFixed(2):this.realPriceInfo.showPrice=this.realPriceInfo.new_price},jumpToDesc:function(){this.$csdn.report(this.$reportEventList.mVipVipCardClick,{a_vip_region:2,a_vip_goods:parseInt(this.selectCardItem.ext.goodsId)},this),t.navigateTo({url:"/pages/vip/desc"})},initData:function(){this.loadVipConfigInfoSuccess(),this.loadVipGoodsList()},loadVipConfigInfoSuccess:function(){this.delVipGoodsIdList=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.newDelVipGoodsIdList?getApp().globalData.communityConfigInfo.newDelVipGoodsIdList:[],this.vipIndexTitle=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.vipIndexTitle?getApp().globalData.communityConfigInfo.vipIndexTitle:"",this.vipIndexDesc=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.vipIndexDesc?getApp().globalData.communityConfigInfo.vipIndexDesc:"",this.shareInfo=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.vipShareInfo?getApp().globalData.communityConfigInfo.vipShareInfo:null,this.vipAdsPopupInfo=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.vipAdsPopupInfo?getApp().globalData.communityConfigInfo.vipAdsPopupInfo:null,this.vipAdsPopupShow=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.vipAdsPopupShow?getApp().globalData.communityConfigInfo.vipAdsPopupShow:null,1==this.vipAdsPopupShow?getApp().globalData.showAdsPopup=!0:getApp().globalData.showAdsPopup=!1,this.showAdsPopup=getApp().globalData.showAdsPopup,this.vipIndexRequestSendActivityCoupon=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.vipIndexRequestSendActivityCoupon?getApp().globalData.communityConfigInfo.vipIndexRequestSendActivityCoupon:null,this.jumpSigningProtocoUrl=getApp().globalData.communityConfigInfo&&getApp().globalData.communityConfigInfo.jumpSigningProtocoUrl?getApp().globalData.communityConfigInfo.jumpSigningProtocoUrl:null,this.getABTest(),this.sendActivityCoupon(),console.log("this.vipAdsPopupInfo",this.vipAdsPopupInfo)},getGoodsEquity:function(t){var o=this;a.default.getPermission({data:{goodsId:t},header:{}}).then((function(t){if(console.log("getPermission : res: ",t),t&&(!t||200===t.code&&t.data))o.selectedEquityInfo={equityList:t.data};else{var i=!t||t&&!t.msg?"网络波动，请重试":t.msg;o.$csdn.showToast(i)}})).catch((function(t){console.log("getPermission: err :",t)}))},getConfig:function(){var t=this;n.default.getConfig({data:{bizNo:"miniappvip",mapping:"vipGiftList,vipBackPopupInfo,vipGiftPupopInfo,defaultVipSku"},header:{}}).then((function(o){if(console.log("signService.getConfig : res: ",o),o&&(!o||200===o.code&&o.data))t.config=o.data,t.vipGiftList=o.data.vipGiftList?o.data.vipGiftList:{},t.vipBackPopupInfo=o.data.vipBackPopupInfo?o.data.vipBackPopupInfo:null,t.vipGiftPupopInfo=o.data.vipGiftPupopInfo?o.data.vipGiftPupopInfo:null;else{var i=!o||o&&!o.msg?"网络波动，请重试":o.msg;t.$csdn.showToast(i)}})).catch((function(t){console.log("signService.getConfig: err :",t)}))},loadVipGoodsList:function(){var t=this;e.default.getVipGoodsList({data:{},header:{}}).then((function(o){if(console.log("getVipGoodsList : res: ",o),o&&(!o||200===o.code&&o.data))if(!o||o&&!o.data||o.data&&!o.data.vip){var i=!o||o&&!o.msg?"网络波动，请重试":o.msg;t.$csdn.showToast(i)}else 0!=o.data.vip.length?(t.miniVipList=o.data.miniVip?o.data.miniVip:[],t.dealwithVipGoodsList(o.data.vip)):t.vipCardList=[];else{var e=!o||o&&!o.msg?"网络波动，请重试":o.msg;t.$csdn.showToast(e)}})).catch((function(t){console.log("getVipGoodsList: err :",t)}))},dealwithVipGoodsList:function(t,o){var i,e=0,n=[],a=c(t);try{for(a.s();!(i=a.n()).done;){var s=i.value;this.delVipGoodsIdList.indexOf(s.ext.goodsId)>-1||(s&&s.ext&&6==s.ext.flag&&(86814==s.ext.goodsId?s.showName="VIP月卡":s.showName=this.filterGoodsName(s.name),n.push(s),!this.urlSelectedTab&&this.config&&this.config.defaultVipSku&&s.ext.goodsId==this.config.defaultVipSku&&!this.initSelectCardTag&&(this.selectCardIndex=e,this.initSelectCardTag=!0),o&&s.ext.goodsId==o&&!this.initSelectCardTag&&(this.selectCardIndex=e,this.initSelectCardTag=!0)),e++)}}catch(t){a.e(t)}finally{a.f()}this.vipCardList=n,this.selectCardItem=this.vipCardList[this.selectCardIndex],this.toVipCardViewId="vipCardView"+this.selectCardItem.ext.goodsId,this.getGoodsPriceInfo(),this.getGoodsEquity(this.selectCardItem.ext.rightsGoodsId)},getGoodsPriceInfo:function(){var t=this;if(console.log("getGoodsPriceInfo run =>",getApp().globalData.userLoginStatus),getApp().globalData.userLoginStatus&&this.selectCardItem){var o={goods_id:this.selectCardItem.ext.goodsId,product_id:this.selectCardItem.ext.productId,flag:this.selectCardItem.ext.flag};e.default.getGoodsInfo({data:o,header:{}}).then((function(o){if(console.log("getGoodsInfo : res: ",o),o&&(!o||200===o.code&&o.data))t.realPriceInfo=o.data,t.realPriceInfo&&(t.realPriceInfo.showPrice=t.realPriceInfo.new_price);else{var i=!o||o&&!o.msg?"网络波动，请重试":o.msg;t.$csdn.showToast(i)}})).catch((function(o){console.log("getGoodsInfo: err :",o);var i=!o||o&&!o.msg?"网络波动，请重试":o.msg;t.$csdn.showToast(i)}))}},openVip:function(){if(this.validUserLoginStatus(!0,1,!0,this.$reportEventList.mVipVipCardClick))if(console.log(" openVip run ",getApp().globalData.clientPlatform,getApp().globalData.communityConfigInfo,getApp().globalData.communityConfigInfo.communityIosNotAllowBuyVipOpen),"ios"!=getApp().globalData.clientPlatform&&"iOS"!=getApp().globalData.clientPlatform&&"IOS"!=getApp().globalData.clientPlatform||!getApp().globalData.communityConfigInfo||!getApp().globalData.communityConfigInfo.communityIosNotAllowBuyVipOpen){var t=this;if(!t.openVipTag){console.log("openVip run => "),t.$csdn.report(this.$reportEventList.mVipVipCardClick,{a_vip_order_is_contract:this.selectCardItem&&this.selectCardItem.ext&&this.selectCardItem.ext.isContract>=0?this.selectCardItem.ext.isContract:-1,a_vip_region:1,a_vip_goods:parseInt(this.selectCardItem.ext.goodsId),buyNowUtmSourceVal:this.buyNowUtmSourceVal?this.buyNowUtmSourceVal:""},this),t.openVipTag=!0;var o=t.selectedEquityInfo&&t.selectedEquityInfo.buySuccessUrl?t.selectedEquityInfo.buySuccessUrl:"";if(!o){var i="/pages/vip/index?vipSite="+getApp().globalData.vipSiteDefault,e=getCurrentPages();try{e.length>1&&(i=e[e.length-2].$page.fullPath)}catch(t){console.log("vip buynow get prePage err: ",t)}o=i}1==this.buyNowWay?(0,p.buyNow)(t.selectCardItem.ext.goodsId,1,"","/pages/vip/index?vipSite="+getApp().globalData.vipSiteDefault,2,null,!1,!0,this.buyNowUtmSourceVal):(0,p.buyNow)(t.selectCardItem.ext.goodsId,1,o,"/pages/vip/index?vipSite="+getApp().globalData.vipSiteDefault,2,null,!0,!1,this.buyNowUtmSourceVal),setTimeout((function(){t.openVipTag=!1}),3500)}}else this.$csdn.showToast("ios暂不支持付费")},getUserVipInfo:function(){var t=this;a.default.getUserVipInfo({data:{},header:{}}).then((function(o){if(console.log("getUserVipInfo : res: ",o),o&&(!o||200===o.code&&o.data))t.vipInfo=o.data,getApp().globalData.userVipInfo=o.data;else{var i=!o||o&&!o.msg?"网络波动，请重试":o.msg;t.$csdn.showToast(i)}})).catch((function(o){console.log("getUserVipInfo: err :",o);var i=!o||o&&!o.msg?"网络波动，请重试":o.msg;t.$csdn.showToast(i)}))},sendActivityCoupon:function(){var t=this;console.log("sendActivityCoupon : ",getApp().globalData.userInfo,this.vipIndexRequestSendActivityCoupon,this.sendCouponInfo),getApp().globalData.userInfo&&this.vipIndexRequestSendActivityCoupon&&(this.sendCouponInfo||this.runSendActivityCoupon||(this.runSendActivityCoupon=!0,s.default.autoSendCouponGift({data:{},header:{}}).then((function(o){if(console.log("autoSendCouponGift : res: ",o),o&&(!o||o.code&&200==o.code)){t.sendCouponInfo=o.data;var i="";if(t.sendCouponInfo&&t.sendCouponInfo.couponList){var e,n=c(t.sendCouponInfo.couponList);try{for(n.s();!(e=n.n()).done;){i+=","+e.value.couponKey}}catch(t){n.e(t)}finally{n.f()}i=i.substr(1),t.$csdn.report(t.$reportEventList.mVipVipCardCouponPopup,{a_vip_couponid:i},t)}t.showVipCouponModal()}})).catch((function(o){console.log("autoSendCouponGift: err :",o),t.runSendActivityCoupon=!1}))))},showVipCouponModal:function(){this.showVipCoupon=!0},closeVipCouponModal:function(){this.showVipCoupon=!1,this.getGoodsPriceInfo()},jumpToSigningProtoco:function(){this.jumpSigningProtocoUrl&&this.$csdn.thirdJump(this.jumpSigningProtocoUrl)}}};o.default=f}).call(this,i("543d").default)},f498:function(t,o,i){(function(t){i("b7d0"),e(i("66fd"));var o=e(i("07c6"));function e(t){return t&&t.__esModule?t:{default:t}}wx.__webpack_require_UNI_MP_PLUGIN__=i,t(o.default)}).call(this,i("543d").createPage)}},[["f498","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/vip/index.js");
 		__wxRoute = 'pages/vip/desc';__wxRouteBegin = true; 	__wxAppCurrentFile__ = 'pages/vip/desc.js';	define("pages/vip/desc.js", function(require, module, exports, window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){ 			
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/vip/desc"],{"2f04":function(n,t,e){e.d(t,"b",(function(){return i})),e.d(t,"c",(function(){return o})),e.d(t,"a",(function(){}));var i=function(){this.$createElement;this._self._c},o=[]},"4fb4":function(n,t,e){e.r(t);var i=e("2f04"),o=e("fa3b");for(var u in o)"default"!==u&&function(n){e.d(t,n,(function(){return o[n]}))}(u);e("b6f2"),e("82e4");var a=e("f0c5"),c=Object(a.a)(o.default,i.b,i.c,!1,null,null,null,!1,i.a,void 0);t.default=c.exports},7567:function(n,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,o(e("3d87"));var i=o(e("11ca"));function o(n){return n&&n.__esModule?n:{default:n}}var u={components:{headerBar:function(){Promise.all([e.e("common/vendor"),e.e("components/common/header/header-bar")]).then(function(){return resolve(e("8bfc"))}.bind(null,e)).catch(e.oe)}},data:function(){return{equityTitle:null,equityInfo:null,vipEquityDesc:null}},onLoad:function(){},onShow:function(){this.getVipEquityDescConfig()},methods:{getVipEquityDescConfig:function(){var n=this;i.default.getConfig({data:{bizNo:"miniappvip",mapping:"vipEquityDesc"},header:{}}).then((function(t){if(console.log("signService.getConfig : res: ",t),t&&(!t||200===t.code&&t.data)){var e=t.data.vipEquityDesc?t.data.vipEquityDesc:null;e&&(n.equityTitle=e.vipEquityTitle,n.equityInfo=e.vipEquityList)}else{var i=!t||t&&!t.msg?"网络波动，请重试":t.msg;n.$csdn.showToast(i)}})).catch((function(n){console.log("signService.getConfig: err :",n)}))},backPage:function(){this.$csdn.back()},loadVipDescInfo:function(){if(getApp().globalData.communityConfigInfo){var n=getApp().globalData.communityConfigInfo;(!n||n.vipEquityDesc&&n.vipEquityDesc)&&(this.equityTitle=n.vipEquityTitle,this.equityInfo=n.vipEquityDesc)}}}};t.default=u},7825:function(n,t,e){},"82e4":function(n,t,e){var i=e("9fa7");e.n(i).a},"9fa7":function(n,t,e){},b6f2:function(n,t,e){var i=e("7825");e.n(i).a},bdb6:function(n,t,e){(function(n){e("b7d0"),i(e("66fd"));var t=i(e("4fb4"));function i(n){return n&&n.__esModule?n:{default:n}}wx.__webpack_require_UNI_MP_PLUGIN__=e,n(t.default)}).call(this,e("543d").createPage)},fa3b:function(n,t,e){e.r(t);var i=e("7567"),o=e.n(i);for(var u in i)"default"!==u&&function(n){e.d(t,n,(function(){return i[n]}))}(u);t.default=o.a}},[["bdb6","common/runtime","common/vendor"]]]); 
 			}); 	require("pages/vip/desc.js");
 	